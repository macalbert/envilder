use super::command_line::{CommandDefinition, CommandLine, Selected};
use super::options::Listing;
use crate::terminal::style::{Palette, strip_color_codes};
use envilder_core::domain::environment_variable_name::is_ecmascript_whitespace;

const DEFAULT_WIDTH: usize = 80;
const MIN_WIDTH_TO_WRAP: usize = 40;
const INDENT: usize = 2;
const SPACER: usize = 2;
const HELP_OPTION: (&str, &str) = ("-h, --help", "display help for command");

type Item = (&'static str, &'static str);

pub fn render_help(
    line: &CommandLine,
    command: Selected,
    width: Option<u16>,
    palette: Palette,
) -> String {
    let definition = line.definition(command);
    let width = width.map_or(DEFAULT_WIDTH, usize::from);
    let arguments = definition.arguments.to_vec();
    let options = option_items(definition);
    let subcommands = subcommand_items(line, command);
    let term_width = [&arguments, &options, &subcommands]
        .into_iter()
        .flatten()
        .map(|(term, _)| term.len())
        .max()
        .unwrap_or_default();

    let mut lines = vec![usage(line, command), String::new()];
    lines.push(box_wrap(&(definition.description)(palette), width));
    lines.push(String::new());
    for (heading, items) in [
        ("Arguments:", arguments),
        ("Options:", options),
        ("Commands:", subcommands),
    ] {
        append_section(&mut lines, heading, &items, term_width, width);
    }

    let help = lines.join("\n");
    let Some(after_help) = definition.after_help else {
        return help;
    };
    format!("{help}{after_help}\n")
}

fn usage(line: &CommandLine, command: Selected) -> String {
    let CommandDefinition { name, usage, .. } = line.definition(command);
    match command {
        Selected::Root => format!("Usage: {name} {usage}"),
        Selected::Subcommand(_) => format!("Usage: {} {name} {usage}", line.root.name),
    }
}

fn option_items(definition: &CommandDefinition) -> Vec<Item> {
    definition
        .options
        .iter()
        .filter(|option| option.listing == Listing::Listed)
        .map(|option| (option.flags, option.description))
        .chain([HELP_OPTION])
        .collect()
}

fn subcommand_items(line: &CommandLine, command: Selected) -> Vec<Item> {
    if command != Selected::Root {
        return Vec::new();
    }
    line.subcommands
        .iter()
        .map(|it| (it.term, it.summary))
        .collect()
}

fn append_section(
    lines: &mut Vec<String>,
    heading: &str,
    items: &[Item],
    term_width: usize,
    width: usize,
) {
    if items.is_empty() {
        return;
    }
    lines.push(heading.to_owned());
    lines.extend(
        items
            .iter()
            .map(|(term, description)| format_item(term, description, term_width, width)),
    );
    lines.push(String::new());
}

fn format_item(term: &str, description: &str, term_width: usize, width: usize) -> String {
    let indent = " ".repeat(INDENT);
    let wrapped =
        wrap_description(description, term_width, width).replace('\n', &format!("\n{indent}"));
    format!("{indent}{term:<term_width$}{}{wrapped}", " ".repeat(SPACER))
}

fn wrap_description(description: &str, term_width: usize, width: usize) -> String {
    let remaining = width.saturating_sub(term_width + SPACER + INDENT);
    if remaining < MIN_WIDTH_TO_WRAP {
        return description.to_owned();
    }
    let continuation = format!("\n{}", " ".repeat(term_width + SPACER));
    box_wrap(description, remaining).replace('\n', &continuation)
}

fn box_wrap(text: &str, width: usize) -> String {
    if width < MIN_WIDTH_TO_WRAP {
        return text.to_owned();
    }
    text.split('\n')
        .map(|line| wrap_line(line, width))
        .collect::<Vec<_>>()
        .join("\n")
}

fn wrap_line(line: &str, width: usize) -> String {
    let mut wrapped = String::new();
    let mut used = 0;
    for (index, chunk) in chunks(line).into_iter().enumerate() {
        let chunk_width = display_width(chunk);
        if index == 0 || used + chunk_width <= width {
            wrapped.push_str(chunk);
            used += chunk_width;
            continue;
        }
        let next = chunk.trim_start_matches(is_ecmascript_whitespace);
        wrapped.push('\n');
        wrapped.push_str(next);
        used = display_width(next);
    }
    wrapped
}

fn chunks(line: &str) -> Vec<&str> {
    let mut chunks = Vec::new();
    let mut start = 0;
    let mut in_word = false;
    for (offset, character) in line.char_indices() {
        let is_space = is_ecmascript_whitespace(character);
        if is_space && in_word {
            chunks.push(&line[start..offset]);
            start = offset;
        }
        in_word = !is_space;
    }
    if in_word {
        chunks.push(&line[start..]);
    }
    chunks
}

fn display_width(text: &str) -> usize {
    strip_color_codes(text).encode_utf16().count()
}
