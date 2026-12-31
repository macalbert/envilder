use envilder_core::application::push_single::push_single_command_handler::{
    MapFileRecord, PushSingleCommand,
};
use envilder_core::domain::envilder_error::EnvilderError;
use envilder_core::domain::map_file_target::MapFileTarget;
use envilder_core::domain::masked::{masked_path, masked_value};

use crate::terminal::alignment::rule;
use crate::terminal::output::Output;

pub fn report_started(output: &mut Output, command: &PushSingleCommand) {
    let palette = output.palette;
    let title = palette.bold(&palette.magenta("\u{1F4E4} PUSHING SECRET"));
    output.line(&format!("\n{title}"));
    output.line(&palette.magenta(&rule()));
    output.line(&format!(
        "  {}{}{}{}",
        palette.dim("\u{2192} "),
        palette.bold(&command.key),
        palette.dim(" \u{2192} "),
        palette.dim(&masked_path(&command.secret_path))
    ));
}

pub fn report_failed(output: &mut Output, error: &EnvilderError) {
    output.error_line(&format!(
        "Failed to push variable to secret store: {}",
        error.message()
    ));
}

pub fn report_pushed(output: &mut Output, command: &PushSingleCommand, record: MapFileRecord) {
    let palette = output.palette;
    output.line(&format!(
        "\n{}{}{}{}{}{}{}\n",
        palette.bold(&palette.green("\u{2b50} SECRET PUSHED")),
        palette.dim("  \u{2014}  "),
        palette.bold(&command.key),
        palette.dim("="),
        masked_value(&command.value),
        palette.dim(" \u{2192} "),
        palette.dim(&masked_path(&command.secret_path))
    ));
    report_map_file(output, command, record);
}

fn report_map_file(output: &mut Output, command: &PushSingleCommand, record: MapFileRecord) {
    let Some(map_file) = command.map_file.as_deref() else {
        return;
    };
    let summary = match record {
        MapFileRecord::NotRequested => return,
        MapFileRecord::Created => format!("Created {map_file}"),
        MapFileRecord::Added => format!("Added {} to {map_file}", command.key),
        MapFileRecord::Unchanged => {
            format!("{} already mapped in {map_file}, no changes", command.key)
        }
        MapFileRecord::TargetMismatch(file_target) => {
            let warning = format!(
                "\u{26a0} {map_file} targets {}, but the secret was pushed to {}. \
                 The mapping was not added. Use --map=<file> to record it in a different map file.",
                describe(&file_target),
                describe(&command.target)
            );
            let warning = output.palette.yellow(&warning);
            output.error_line(&warning);
            return;
        }
    };
    let check = output.palette.green("\u{2713}");
    output.line(&format!("{check} {summary}\n"));
}

/// Provider and vault name only: a vault URL may carry credentials.
fn describe(target: &MapFileTarget) -> String {
    let vault_name = target
        .vault_url
        .as_deref()
        .filter(|_| target.provider == "azure")
        .and_then(host_of)
        .and_then(|host| host.split('.').next());
    match vault_name {
        Some(name) => format!("{} ({})", target.provider, name.to_lowercase()),
        None => target.provider.clone(),
    }
}

fn host_of(url: &str) -> Option<&str> {
    let (_, rest) = url.trim().split_once("://")?;
    let authority = rest.split(['/', '?', '#']).next()?;
    let host = authority.rsplit('@').next()?.split(':').next()?;
    Some(host).filter(|it| !it.is_empty())
}
