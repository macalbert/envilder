//! Rebuilt from known-safe parts only (#554): even a mistyped option name can be a secret.

use super::command_line::{CommandDefinition, CommandLine};
use super::options::Listing;
use super::parse::{ParseFailure, ParseProblem};

const MAX_DISTANCE: usize = 3;
const MIN_SIMILARITY: f64 = 0.4;

pub fn render_parse_failure(line: &CommandLine, failure: &ParseFailure) -> String {
    match &failure.problem {
        ParseProblem::UnknownOption(token) => render_unknown_option(line, failure, token),
        ParseProblem::TooManyArguments(received) => {
            format!("error: too many arguments. Expected 0 arguments but got {received}.\n")
        }
        ParseProblem::MissingArgument(flags) => {
            format!("error: option '{flags}' argument missing\n")
        }
    }
}

fn render_unknown_option(line: &CommandLine, failure: &ParseFailure, token: &str) -> String {
    let generic = || format!("error: unknown option. Run {} --help.\n", line.root.name);
    if !token.starts_with("--") {
        return render_unknown_short_option(token).unwrap_or_else(generic);
    }
    let Some(name) = safe_long_name(token) else {
        return generic();
    };
    let candidates = listed_long_names(line.definition(failure.command));
    match suggest_similar(name, &candidates).as_slice() {
        [] => generic(),
        [only] => format!("error: unknown option '{name}' (Did you mean {only}?)\n"),
        several => format!(
            "error: unknown option '{name}' (Did you mean one of {}?)\n",
            several.join(", ")
        ),
    }
}

fn render_unknown_short_option(token: &str) -> Option<String> {
    let name = token.strip_prefix('-')?.chars().next()?;
    name.is_ascii_alphanumeric()
        .then(|| format!("error: unknown option '-{name}'\n"))
}

fn safe_long_name(token: &str) -> Option<&str> {
    let name = token.strip_prefix("--")?;
    if !name.starts_with(|it: char| it.is_ascii_alphanumeric()) {
        return None;
    }
    let end = name
        .find(|it: char| !it.is_ascii_alphanumeric() && it != '-')
        .unwrap_or(name.len());
    Some(&token[..end + 2])
}

fn listed_long_names(command: &CommandDefinition) -> Vec<&'static str> {
    command
        .options
        .iter()
        .filter(|option| option.listing == Listing::Listed)
        .map(|option| option.long)
        .chain(["--help"])
        .collect()
}

fn suggest_similar(flag: &str, candidates: &[&'static str]) -> Vec<&'static str> {
    let word = &flag[2..];
    let mut best = MAX_DISTANCE;
    let mut similar = Vec::new();
    for candidate in candidates {
        let name = &candidate[2..];
        let distance = edit_distance(word, name);
        let length = word.len().max(name.len());
        let similarity = (length as f64 - distance as f64) / length as f64;
        if similarity <= MIN_SIMILARITY || distance > best {
            continue;
        }
        if distance < best {
            best = distance;
            similar.clear();
        }
        similar.push(*candidate);
    }
    similar.sort_unstable();
    similar
}

fn edit_distance(left: &str, right: &str) -> usize {
    let (left, right) = (left.as_bytes(), right.as_bytes());
    if left.len().abs_diff(right.len()) > MAX_DISTANCE {
        return left.len().max(right.len());
    }
    let mut distances = vec![vec![0; right.len() + 1]; left.len() + 1];
    for (row, cells) in distances.iter_mut().enumerate() {
        cells[0] = row;
    }
    for (column, cell) in distances[0].iter_mut().enumerate() {
        *cell = column;
    }
    for column in 1..=right.len() {
        for row in 1..=left.len() {
            let cost = usize::from(left[row - 1] != right[column - 1]);
            let mut distance = (distances[row - 1][column] + 1)
                .min(distances[row][column - 1] + 1)
                .min(distances[row - 1][column - 1] + cost);
            let is_transposition = row > 1
                && column > 1
                && left[row - 1] == right[column - 2]
                && left[row - 2] == right[column - 1];
            if is_transposition {
                distance = distance.min(distances[row - 2][column - 2] + 1);
            }
            distances[row][column] = distance;
        }
    }
    distances[left.len()][right.len()]
}
