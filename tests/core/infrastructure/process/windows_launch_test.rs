#![allow(non_snake_case)]

use std::collections::HashMap;
use std::path::Path;

use envilder_core::infrastructure::process::windows_launch::{Launch, Search, plan};

#[derive(Default)]
struct Disk(HashMap<&'static str, &'static str>);

impl Disk {
    fn with(files: &[(&'static str, &'static str)]) -> Self {
        Self(files.iter().copied().collect())
    }

    fn plan(&self, program: &str, arguments: &[&str]) -> Option<Launch> {
        self.plan_on(r"C:\first;C:\second", program, arguments)
    }

    fn plan_on(&self, path: &str, program: &str, arguments: &[&str]) -> Option<Launch> {
        self.plan_from(r"C:\work", path, program, arguments)
    }

    fn plan_from(
        &self,
        current_directory: &str,
        path: &str,
        program: &str,
        arguments: &[&str],
    ) -> Option<Launch> {
        let arguments: Vec<String> = arguments.iter().map(|it| (*it).to_owned()).collect();
        let search = Search {
            path,
            path_extensions: ".COM;.EXE;.BAT;.CMD",
            current_directory,
            is_file: &|path: &Path| self.find(path).is_some(),
            read_start: &|path: &Path| self.find(path).map(|it| it.as_bytes().to_vec()),
        };
        plan(program, &arguments, &search).ok()
    }

    fn find(&self, path: &Path) -> Option<&'static str> {
        let wanted = path.to_string_lossy().to_lowercase();
        self.0
            .iter()
            .find(|(name, _)| name.to_lowercase() == wanted)
            .map(|(_, content)| *content)
    }
}

fn program(path: &str, arguments: &[&str]) -> Option<Launch> {
    Some(Launch::Program {
        path: path.to_owned(),
        arguments: arguments.iter().map(|it| (*it).to_owned()).collect(),
    })
}

#[test]
fn Should_RunTheExecutableFoundOnThePath_When_TheNameHasNoExtension() {
    // Arrange
    let disk = Disk::with(&[(r"C:\second\tool.EXE", "")]);

    // Act
    let actual = disk.plan("tool", &["a b"]);

    // Assert
    assert_eq!(actual, program(r"C:\second\tool.EXE", &["a b"]));
}

#[test]
fn Should_SearchTheCurrentDirectoryFirst_When_ResolvingAName() {
    // Arrange
    let disk = Disk::with(&[(r"C:\work\npm.CMD", ""), (r"C:\first\npm.CMD", "")]);

    // Act
    let actual = disk.plan("npm", &[]);

    // Assert
    assert_eq!(actual, program(r"C:\work\npm.CMD", &[]));
}

#[test]
fn Should_ResolveFromTheCurrentDirectory_When_TheNameIsARelativePath() {
    // Arrange
    let disk = Disk::with(&[(r"C:\work\bin\tool.exe", "")]);

    // Act
    let actual = disk.plan("./bin/tool.exe", &[]);

    // Assert
    assert_eq!(actual, program(r"C:\work\bin\tool.exe", &[]));
}

#[test]
fn Should_ResolveFromTheDriveRoot_When_ThePathStartsWithASlash() {
    for name in ["/tools/tool.exe", r"\tools\tool.exe"] {
        // Arrange
        let disk = Disk::with(&[(r"C:\work\tools\tool.exe", ""), (r"C:\tools\tool.exe", "")]);

        // Act
        let actual = disk.plan(name, &[]);

        // Assert
        assert_eq!(actual, program(r"C:\tools\tool.exe", &[]), "{name}");
    }
}

#[test]
fn Should_ResolveFromTheShare_When_ThePathStartsWithTwoSlashes() {
    // Arrange
    let disk = Disk::with(&[(r"\\server\share\tool.exe", "")]);

    // Act
    let actual = disk.plan("//server/share/tool.exe", &[]);

    // Assert
    assert_eq!(actual, program(r"\\server\share\tool.exe", &[]));
}

#[test]
fn Should_KeepTheShare_When_ThePathGoesAboveIt() {
    for name in [
        "//server/share/../tool.exe",
        r"\\server\share\a\..\..\tool.exe",
        r"\\server\\share\\tool.exe",
    ] {
        // Arrange
        let disk = Disk::with(&[(r"\\server\share\tool.exe", "")]);

        // Act
        let actual = disk.plan(name, &[]);

        // Assert
        assert_eq!(actual, program(r"\\server\share\tool.exe", &[]), "{name}");
    }
}

#[test]
fn Should_ResolveFromTheCurrentShare_When_TheCurrentDirectoryIsOnAShare() {
    for name in ["/tool.exe", r"\tool.exe", r"..\..\tool.exe"] {
        // Arrange
        let disk = Disk::with(&[(r"\\server\share\tool.exe", "")]);

        // Act
        let actual = disk.plan_from(r"\\server\share\work", "", name, &[]);

        // Assert
        assert_eq!(actual, program(r"\\server\share\tool.exe", &[]), "{name}");
    }
}

#[test]
fn Should_KeepTheParentSegment_When_ThePathIsRelativeToADrive() {
    // Arrange
    let disk = Disk::with(&[(r"D:..\tool.exe", "")]);

    // Act
    let actual = disk.plan(r"D:..\tool.exe", &[]);

    // Assert
    assert_eq!(actual, program(r"D:..\tool.exe", &[]));
}

#[test]
fn Should_ResolveFromTheDriveRoot_When_APathEntryStartsWithASlash() {
    // Arrange
    let disk = Disk::with(&[(r"C:\tools\tool.EXE", "")]);

    // Act
    let actual = disk.plan_on("/tools", "tool", &[]);

    // Assert
    assert_eq!(actual, program(r"C:\tools\tool.EXE", &[]));
}

#[test]
fn Should_RunTheInterpreter_When_TheFileStartsWithAShebang() {
    // Arrange
    let disk = Disk::with(&[
        (r"C:\work\script", "#!/usr/bin/env node\n"),
        (r"C:\first\node.EXE", ""),
    ]);

    // Act
    let actual = disk.plan("./script", &["x"]);

    // Assert
    assert_eq!(
        actual,
        program(r"C:\first\node.EXE", &[r"C:\work\script", "x"])
    );
}

#[test]
fn Should_AskCmd_When_TheCommandIsNotAFile() {
    // Arrange
    let disk = Disk::default();

    // Act
    let actual = disk.plan("echo", &["a b", "%PATH%", "x&y"]);

    // Assert
    assert_eq!(
        actual,
        Some(Launch::Shell {
            command_line: r#""echo" ^"a^ b^" ^"%%cd:~,%PATH%%cd:~,%^" ^"x^&y^""#.to_owned(),
            is_resolved: false,
        })
    );
}

#[test]
fn Should_AskCmd_When_TheFileIsNeitherAProgramNorABatchFile() {
    // Arrange
    let disk = Disk::with(&[(r"C:\first\script.ps1", "")]);

    // Act
    let actual = disk.plan("script.ps1", &[]);

    // Assert
    assert_eq!(
        actual,
        Some(Launch::Shell {
            command_line: r#""script.ps1""#.to_owned(),
            is_resolved: true,
        })
    );
}

#[test]
fn Should_RefuseALineBreak_When_CmdWouldReadIt() {
    // Arrange
    let disk = Disk::default();

    // Act
    let actual = disk.plan("echo", &["a\nb"]);

    // Assert
    assert_eq!(actual, None);
}
