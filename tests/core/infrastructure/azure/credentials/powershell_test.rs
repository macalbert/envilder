#![allow(non_snake_case)]

use envilder_core::infrastructure::azure::credentials::powershell::{
    explain_powershell_failure, read_token,
};

#[test]
fn Should_UseTheNodeMessage_When_PowerShellIsNotSignedIn() {
    // Act
    let actual = [
        "Run Connect-AzAccount to login",
        "The specified module 'Az.Accounts' with version '2.2.0' was not loaded because no \
         valid module file was found in any module directory",
    ]
    .map(explain_powershell_failure);

    // Assert
    assert_eq!(
        actual[0],
        "Please run 'Connect-AzAccount' from PowerShell to authenticate before using this \
         credential."
    );
    assert!(actual[1].starts_with("The 'Az.Account' module >= 2.2.0 is not installed."));
}

const POWERSHELL_TOKEN: &str =
    r#"{ "ExpiresOn": "2099-01-01T00:00:00+00:00", "Token": "fake-token" }"#;

#[test]
fn Should_ReadTheToken_When_PowerShellAlsoWarns() {
    // Arrange
    let warned =
        format!("WARNING: {{ShowSecrets}} changes in a {{ later version.\n{POWERSHELL_TOKEN}\n");

    // Act
    let actual = [
        read_token(POWERSHELL_TOKEN, ""),
        read_token(&warned, ""),
        read_token(POWERSHELL_TOKEN, "WARNING: fake"),
    ]
    .map(|it| it.map(|token| token.token.secret().to_owned()));

    // Assert
    assert_eq!(actual, [(); 3].map(|()| Ok("fake-token".to_owned())));
}

#[test]
fn Should_ReportTheErrorOutput_When_PowerShellReturnsNoToken() {
    // Arrange
    let empty = r#"{ "ExpiresOn": null, "Token": null }"#;

    // Act
    let actual = [
        read_token(empty, "Run Connect-AzAccount to login"),
        read_token(empty, " "),
    ]
    .map(|it| it.map(|token| token.token.secret().to_owned()));

    // Assert
    assert_eq!(
        actual,
        [
            Err("Run Connect-AzAccount to login".to_owned()),
            Err("PowerShell returned no access token".to_owned()),
        ]
    );
}
