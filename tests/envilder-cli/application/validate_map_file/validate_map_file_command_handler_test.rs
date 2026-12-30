#![allow(non_snake_case)]

#[path = "../../support/in_memory_cli.rs"]
mod in_memory_cli;

use envilder_cli::application::validate_map_file::validate_map_file_command::ValidateMapFileCommand;
use envilder_cli::application::validate_map_file::validate_map_file_command_handler::ValidateMapFileCommandHandler;
use envilder_cli::domain::cli_error::CliError;
use in_memory_cli::InMemoryMapFiles;

#[test]
fn Should_FailToRead_When_TheMapFileDoesNotExist() {
    // Arrange
    let map_files = InMemoryMapFiles::default();
    let sut = ValidateMapFileCommandHandler::new(&map_files);
    let command = ValidateMapFileCommand {
        map_path: "absent.json".to_owned(),
        ..ValidateMapFileCommand::default()
    };

    // Act
    let actual = sut.handle(command);

    // Assert
    assert_eq!(
        actual,
        Err(CliError::EnvironmentFile(
            "Failed to read map file: absent.json".to_owned()
        ))
    );
}
