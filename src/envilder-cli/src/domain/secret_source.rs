use url::Url;

/// Where the secrets come from, as shown to the user. Never the full vault
/// URL, which can carry credentials.
pub fn describe_secret_source(
    provider: &str,
    profile: Option<&str>,
    vault_url: Option<&str>,
) -> String {
    if let (true, Some(profile)) = (provider == "aws", profile) {
        return format!("{provider}, profile={profile}");
    }
    if let (true, Some(host)) = (provider == "azure", vault_url.and_then(host_of)) {
        return format!("{provider}, vault={host}");
    }
    provider.to_owned()
}

/// The host, with its port when it is not the default one.
fn host_of(url: &str) -> Option<String> {
    let url = Url::parse(url).ok()?;
    let host = url.host_str()?;
    let port = url
        .port()
        .map_or_else(String::new, |port| format!(":{port}"));
    Some(format!("{host}{port}"))
}
