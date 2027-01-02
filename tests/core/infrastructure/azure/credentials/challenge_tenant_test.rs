#![allow(non_snake_case)]

use envilder_core::infrastructure::azure::credentials::challenge_tenant::tenant_of_challenge;

#[test]
fn Should_TakeTheTenantOfTheChallenge_When_ItIsPlain() {
    // Act
    let actual = [
        r#"Bearer authorization="https://login.microsoftonline.com/fake-tenant", resource="x""#,
        r#"Bearer authorization="https://login.microsoftonline.com/a;rm", resource="x""#,
        "Bearer",
    ]
    .map(tenant_of_challenge);

    // Assert
    assert_eq!(actual, [Some("fake-tenant".to_owned()), None, None]);
}
