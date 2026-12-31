#![allow(non_snake_case)]

use envilder_core::domain::child_environment::{
    Platform, compose_child_environment, find_case_collision_problem,
};

fn variables(pairs: &[(&str, &str)]) -> Vec<(String, String)> {
    pairs
        .iter()
        .map(|(name, value)| (name.to_string(), value.to_string()))
        .collect()
}

#[test]
fn Should_LetTheMapFileWin_When_NamesAreTheSame() {
    // Arrange
    let inherited = variables(&[("API_KEY", "from-shell"), ("HOME", "/home/dev")]);
    let resolved = variables(&[("API_KEY", "from-provider")]);

    // Act
    let actual = compose_child_environment(inherited, resolved, Platform::Posix);

    // Assert
    assert_eq!(
        actual.variables,
        variables(&[("HOME", "/home/dev"), ("API_KEY", "from-provider")])
    );
    assert_eq!(actual.overridden, ["API_KEY"]);
}

#[test]
fn Should_MergeNamesWithoutCase_When_PlatformIsWindows() {
    // Arrange
    let inherited = variables(&[("Path", "C:\\Windows")]);
    let resolved = variables(&[("PATH", "C:\\mapped")]);

    // Act
    let actual = compose_child_environment(inherited, resolved, Platform::Windows);

    // Assert
    assert_eq!(actual.variables, variables(&[("PATH", "C:\\mapped")]));
    assert_eq!(actual.overridden, ["Path"]);
}

#[test]
fn Should_KeepBothNames_When_PlatformIsPosix() {
    // Arrange
    let inherited = variables(&[("Path", "/inherited")]);
    let resolved = variables(&[("PATH", "/mapped")]);

    // Act
    let actual = compose_child_environment(inherited, resolved, Platform::Posix);

    // Assert
    assert_eq!(
        actual.variables,
        variables(&[("Path", "/inherited"), ("PATH", "/mapped")])
    );
    assert!(actual.overridden.is_empty());
}

#[test]
fn Should_RecognizeWindows_When_NodeNamesThePlatform() {
    // Act
    let actual = [
        Platform::from_node_name("win32"),
        Platform::from_node_name("darwin"),
    ];

    // Assert
    assert_eq!(actual, [Platform::Windows, Platform::Posix]);
}

#[test]
fn Should_ListEveryGroup_When_NamesDifferOnlyByCaseOnWindows() {
    // Arrange
    let names = ["Path", "Key", "PATH", "KEY", "HOME"];

    // Act
    let actual = find_case_collision_problem(&names, Platform::Windows);

    // Assert
    assert_eq!(
        actual.as_deref(),
        Some(
            "Map file declares variables that differ only by case (Path, PATH; Key, KEY); \
             Windows treats them as the same variable."
        )
    );
}

#[test]
fn Should_FindNoProblem_When_NamesDifferOnlyByCaseOnPosix() {
    // Arrange
    let names = ["Path", "PATH"];

    // Act
    let actual = find_case_collision_problem(&names, Platform::Posix);

    // Assert
    assert_eq!(actual, None);
}
