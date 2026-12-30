use std::env;
use std::io::{self, IsTerminal, Write};
use std::process::{self, ExitCode};

use envilder_cli::apps::cli::run::{Host, Streams, run};
use envilder_cli::apps::cli::style::Terminal;
use envilder_cli::infrastructure::cloud_secret_provider_factory::CloudSecretProviderFactory;
use envilder_cli::infrastructure::local_files::LocalFiles;
use envilder_cli::infrastructure::process::aws_cli_login::AwsCliLogin;
use envilder_cli::infrastructure::process::system_process_runner::SystemProcessRunner;
use envilder_cli::infrastructure::terminal_console::TerminalConsole;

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
        processes: &SystemProcessRunner,
        console: &TerminalConsole,
        sign_in: &AwsCliLogin::of("aws".into()),
    };
    let exit_code = run(
        &host,
        Streams {
            out: &mut io::stdout().lock(),
            err: &mut io::stderr().lock(),
        },
    );
    exit_with(exit_code)
}

/// `ExitCode` carries one byte, and the exit code of a command can be wider.
fn exit_with(exit_code: i32) -> ExitCode {
    if let Ok(exit_code) = u8::try_from(exit_code) {
        return ExitCode::from(exit_code);
    }
    let _ = io::stdout().flush();
    let _ = io::stderr().flush();
    process::exit(exit_code)
}

/// Consoles that predate virtual terminals need it switched on; a failure only
/// means the console cannot show colors.
#[cfg(windows)]
fn enable_colors() {
    let _ = enable_ansi_support::enable_ansi_support();
}

#[cfg(not(windows))]
fn enable_colors() {}
