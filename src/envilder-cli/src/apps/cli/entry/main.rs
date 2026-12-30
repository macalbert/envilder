use std::env;
use std::io::{self, IsTerminal};
use std::process::ExitCode;

use envilder_cli::apps::cli::run::{Host, Streams, run};
use envilder_cli::apps::cli::style::Terminal;
use envilder_cli::infrastructure::cloud_secret_provider_factory::CloudSecretProviderFactory;
use envilder_cli::infrastructure::local_files::LocalFiles;

fn main() -> ExitCode {
    enable_colors();
    let arguments: Vec<String> = env::args_os()
        .skip(1)
        .map(|argument| argument.to_string_lossy().into_owned())
        .collect();
    let environment = |name: &str| env::var_os(name).map(|it| it.to_string_lossy().into_owned());
    let host = Host {
        arguments: &arguments,
        terminal: Terminal {
            stdout_is_tty: io::stdout().is_terminal(),
            stdout_columns: terminal_size::terminal_size_of(io::stdout()).map(|(width, _)| width.0),
            is_windows: cfg!(windows),
        },
        environment: &environment,
        files: &LocalFiles,
        providers: &CloudSecretProviderFactory,
    };
    ExitCode::from(run(
        &host,
        Streams {
            out: &mut io::stdout().lock(),
            err: &mut io::stderr().lock(),
        },
    ))
}

/// Consoles that predate virtual terminals need it switched on; a failure only
/// means the console cannot show colors.
#[cfg(windows)]
fn enable_colors() {
    let _ = enable_ansi_support::enable_ansi_support();
}

#[cfg(not(windows))]
fn enable_colors() {}
