use super::banner::banner;
use super::commands::{CommandKind, CommandSpec, Listing, SUBCOMMANDS};
use crate::apps::cli::style::{Palette, strip_color_codes};
use envilder_core::domain::environment_variable_name::is_ecmascript_whitespace;

const DEFAULT_WIDTH: usize = 80;
const MIN_WIDTH_TO_WRAP: usize = 40;
const INDENT: usize = 2;
const SPACER: usize = 2;
const HELP_OPTION: (&str, &str) = ("-h, --help", "display help for command");

type Item = (&'static str, &'static str);

pub fn render_help(command: CommandKind, width: Option<u16>, palette: Palette) -> String {
    let spec = command.spec();
    let width = width.map_or(DEFAULT_WIDTH, usize::from);
    let arguments = spec.arguments.to_vec();
    let options = option_items(spec);
    let subcommands = subcommand_items(command);
    let term_width = [&arguments, &options, &subcommands]
        .into_iter()
        .flatten()
        .map(|(term, _)| term.len())
        .max()
        .unwrap_or_default();

    let mut lines = vec![usage(spec), String::new()];
    lines.push(box_wrap(&description(spec, palette), width));
    lines.push(String::new());
    for (heading, items) in [
        ("Arguments:", arguments),
        ("Options:", options),
        ("Commands:", subcommands),
    ] {
        append_section(&mut lines, heading, &items, term_width, width);
    }

    let help = lines.join("\n");
    let Some(after_help) = spec.after_help else {
        return help;
    };
    format!("{help}{after_help}\n")
}

fn usage(spec: &CommandSpec) -> String {
    if spec.kind == CommandKind::Root {
        return format!("Usage: {} {}", spec.name, spec.usage);
    }
    format!(
        "Usage: {} {} {}",
        CommandKind::Root.spec().name,
        spec.name,
        spec.usage
    )
}

fn description(spec: &CommandSpec, palette: Palette) -> String {
    if spec.kind == CommandKind::Root {
        return banner(palette);
    }
    spec.description.to_owned()
}

fn option_items(spec: &CommandSpec) -> Vec<Item> {
    spec.options
        .iter()
        .filter(|option| option.listing == Listing::Listed)
        .map(|option| (option.flags, option.description))
        .chain([HELP_OPTION])
        .collect()
}

fn subcommand_items(command: CommandKind) -> Vec<Item> {
    if command != CommandKind::Root {
        return Vec::new();
    }
    SUBCOMMANDS
        .iter()
        .map(|kind| (kind.spec().term, kind.spec().summary))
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
