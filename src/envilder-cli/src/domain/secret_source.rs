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

/// The host of an `https` URL, with its port when it is not the default one.
fn host_of(url: &str) -> Option<String> {
    let (scheme, rest) = url.split_once("://")?;
    if !scheme.eq_ignore_ascii_case("https") {
        return None;
    }
    let authority = rest.split(['/', '?', '#', '\\']).next()?;
    let host = authority
        .rsplit_once('@')
        .map_or(authority, |(_, host)| host);
    let host = host.strip_suffix(":443").unwrap_or(host);
    (!host.is_empty()).then(|| host.to_ascii_lowercase())
}
