use envilder_core::domain::map_file_validator::{MapFileViolation, ProviderOverrides};
use serde::Serialize;

use super::command_line::parser::{Invocation, Options};
use super::error_presenter::{FAILURE, present_error};
use super::not_available::Unavailable;
use super::output::Output;
use crate::application::validate_map_file::validate_map_file_command::ValidateMapFileCommand;
use crate::application::validate_map_file::validate_map_file_command_handler::ValidateMapFileCommandHandler;
use crate::domain::cli_error::CliError;
use crate::domain::map_file_path::resolve_map_file_path;
use crate::domain::ports::map_file_reader::MapFileReader;

const ROOT_OPTIONS: [&str; 10] = [
    "--map",
    "--profile",
    "--provider",
    "--vault-url",
    "--envfile",
    "--push",
    "--key",
    "--value",
    "--secret-path",
    "--ssm-path",
];

struct CheckedMapFile {
    path: String,
    violations: Vec<MapFileViolation>,
}

impl CheckedMapFile {
    fn exit_code(&self) -> u8 {
        if self.violations.is_empty() {
            return 0;
        }
        FAILURE
    }
}

pub fn run(map_files: &dyn MapFileReader, output: &mut Output, invocation: &Invocation) -> u8 {
    if let Some(problem) = find_usage_error(invocation) {
        let message = output.palette.red(&format!("error: {problem}"));
        output.error_line(&message);
        return FAILURE;
    }
    let options = &invocation.options;
    let json = options.value("--format") == Some("json");
    if let Some(unavailable) = find_unavailable(options) {
        if json {
            let offline = options.is_set("--offline");
            print_document(output, offline, None, Some(unavailable.message()));
        }
        return unavailable.report(output);
    }
    let checked = check_map_file(map_files, options);
    if json {
        return report_json(output, checked);
    }
    report_text(output, checked)
}

fn find_unavailable(options: &Options) -> Option<Unavailable> {
    if !options.is_set("--offline") {
        return Some(Unavailable::RemoteValidation);
    }
    options
        .is_set("--envfile")
        .then_some(Unavailable::EnvFileComparison)
}

fn find_usage_error(invocation: &Invocation) -> Option<String> {
    let misplaced: Vec<&str> = ROOT_OPTIONS
        .into_iter()
        .filter(|it| invocation.root.is_set(it))
        .collect();
    if !misplaced.is_empty() {
        return Some(format!(
            "Put envilder options after \"validate\" (found {}).",
            misplaced.join(", ")
        ));
    }
    let format = invocation.options.value("--format")?;
    if format == "text" || format == "json" {
        return None;
    }
    Some("--format must be text or json.".to_owned())
}

fn check_map_file(
    map_files: &dyn MapFileReader,
    options: &Options,
) -> Result<CheckedMapFile, CliError> {
    let path = resolve_map_file_path(options.value("--map"), |it| map_files.exists(it))?;
    let owned = |name| options.value(name).map(str::to_owned);
    let violations =
        ValidateMapFileCommandHandler::new(map_files).handle(ValidateMapFileCommand {
            map_path: path.clone(),
            overrides: ProviderOverrides {
                provider: owned("--provider"),
                profile: owned("--profile"),
                vault_url: owned("--vault-url"),
            },
        })?;
    Ok(CheckedMapFile { path, violations })
}

fn report_text(output: &mut Output, checked: Result<CheckedMapFile, CliError>) -> u8 {
    let checked = match checked {
        Ok(checked) => checked,
        Err(error) => return present_error(output, &error),
    };
    let palette = output.palette;
    if checked.violations.is_empty() {
        output.line(&palette.green(&format!("\u{2713} Map file valid: {}", checked.path)));
        output.line(&palette.dim(
            "  Remote validation skipped (--offline): no provider was called, so the secrets were not checked.",
        ));
        return checked.exit_code();
    }
    let count = match checked.violations.len() {
        1 => "1 problem".to_owned(),
        several => format!("{several} problems"),
    };
    let summary = format!("\u{2717} Map file invalid: {} ({count})", checked.path);
    output.error_line(&palette.red(&summary));
    for violation in &checked.violations {
        let bullet = palette.red("\u{2022}");
        output.error_line(&format!("  {bullet} {}", violation.message));
    }
    checked.exit_code()
}

#[derive(Serialize)]
struct ValidationDocument<'a> {
    valid: bool,
    offline: bool,
    #[serde(rename = "mapFile", skip_serializing_if = "Option::is_none")]
    map_file: Option<MapFileDocument<'a>>,
    #[serde(skip_serializing_if = "Option::is_none")]
    error: Option<ErrorDocument<'a>>,
}

#[derive(Serialize)]
struct MapFileDocument<'a> {
    path: &'a str,
    valid: bool,
    errors: Vec<ViolationDocument<'a>>,
}

#[derive(Serialize)]
struct ViolationDocument<'a> {
    key: &'a str,
    message: &'a str,
}

#[derive(Serialize)]
struct ErrorDocument<'a> {
    message: &'a str,
}

fn report_json(output: &mut Output, checked: Result<CheckedMapFile, CliError>) -> u8 {
    let map_file = checked.as_ref().ok().map(|checked| MapFileDocument {
        path: &checked.path,
        valid: checked.violations.is_empty(),
        errors: checked
            .violations
            .iter()
            .map(|violation| ViolationDocument {
                key: &violation.key,
                message: &violation.message,
            })
            .collect(),
    });
    let error = checked.as_ref().err().map(CliError::message);
    print_document(output, true, map_file, error);
    match &checked {
        Ok(checked) => checked.exit_code(),
        Err(error) => present_error(output, error),
    }
}

fn print_document(
    output: &mut Output,
    offline: bool,
    map_file: Option<MapFileDocument>,
    error: Option<&str>,
) {
    let document = ValidationDocument {
        valid: map_file.as_ref().is_some_and(|it| it.valid),
        offline,
        map_file,
        error: error.map(|message| ErrorDocument { message }),
    };
    let json = serde_json::to_string_pretty(&document).expect("the document is serializable");
    output.line(&json);
}
