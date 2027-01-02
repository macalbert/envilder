#![allow(non_snake_case)]

use envilder_core::infrastructure::azure::credentials::selection::{
    Probe, Source, selected_sources,
};

#[test]
fn Should_FollowTheNodeOrder_When_NoSettingIsGiven() {
    // Act
    let actual = selected_sources(None).unwrap();

    // Assert
    assert_eq!(
        actual,
        vec![
            Source::Environment,
            Source::WorkloadIdentity,
            Source::ManagedIdentity(Probe::First),
            Source::VisualStudioCode,
            Source::AzureCli,
            Source::AzurePowerShell,
            Source::AzureDeveloperCli,
        ]
    );
}

#[test]
fn Should_NarrowTheChain_When_AzureTokenCredentialsIsSet() {
    // Act
    let actual = ["prod", " AzureCliCredential ", "ManagedIdentityCredential"]
        .map(|it| selected_sources(Some(it)).unwrap());

    // Assert
    assert_eq!(
        actual,
        [
            vec![
                Source::Environment,
                Source::WorkloadIdentity,
                Source::ManagedIdentity(Probe::First),
            ],
            vec![Source::AzureCli],
            vec![Source::ManagedIdentity(Probe::Skipped)],
        ]
    );
}

#[test]
fn Should_Refuse_When_AzureTokenCredentialsIsUnknown() {
    // Act
    let actual = selected_sources(Some("Nope"));

    // Assert
    assert_eq!(
        actual.unwrap_err(),
        "Invalid value for AZURE_TOKEN_CREDENTIALS = Nope. Valid values are 'prod' or 'dev' or \
         any of these credentials - EnvironmentCredential, WorkloadIdentityCredential, \
         ManagedIdentityCredential, VisualStudioCodeCredential, AzureCliCredential, \
         AzurePowerShellCredential, AzureDeveloperCliCredential."
    );
}
