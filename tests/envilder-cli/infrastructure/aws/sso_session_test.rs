#![allow(non_snake_case)]

//! Nothing leaves this machine: credentials fail before any request to AWS.

use std::fs;
use std::io::{BufRead, BufReader, Write};
use std::net::TcpListener;
use std::path::{Path, PathBuf};
use std::process::{Command, Output};

/// Named as the SDK does: the SHA-1 of the start URL and of the session name.
const LEGACY_TOKEN_FILE: &str = "5204ceb867674c6a29231a1cd49fc67ad320fd5c.json";
const SESSION_TOKEN_FILE: &str = "c053ecf9ed41df0311b9df13cc6c3b6078d2d3c2.json";

const CONFIG: &str = "
[profile fake-session]
sso_session = fake
sso_account_id = 000000000000
sso_role_name = FakeRole
region = us-east-1

[sso-session fake]
sso_start_url = https://fake.invalid/start
sso_region = us-east-1

[profile fake-legacy]
sso_start_url = https://fake.invalid/start
sso_region = us-east-1
sso_account_id = 000000000000
sso_role_name = FakeRole
region = us-east-1
";

const EXPIRED_TOKEN: &str = r#"{"startUrl": "https://fake.invalid/start", "region": "us-east-1",
    "accessToken": "fake-token", "expiresAt": "2000-01-01T00:00:00Z"}"#;

fn fake_home(name: &str, token_file: Option<&str>) -> PathBuf {
    let home = PathBuf::from(env!("CARGO_TARGET_TMPDIR")).join(name);
    let cache = home.join(".aws").join("sso").join("cache");
    fs::create_dir_all(&cache).expect("a fake home");
    fs::write(home.join(".aws").join("config"), CONFIG).expect("a configuration");
    if let Some(token_file) = token_file {
        fs::write(cache.join(token_file), EXPIRED_TOKEN).expect("a token");
    }
    fs::write(
        home.join("envilder.json"),
        r#"{"API_KEY": "/fake/api-key"}"#,
    )
    .expect("a map file");
    home
}

fn envilder(home: &Path) -> Command {
    let mut command = Command::new(env!("CARGO_BIN_EXE_envilder"));
    command
        .current_dir(home)
        .env_clear()
        .env("HOME", home)
        .env("USERPROFILE", home);
    if let Some(system_root) = std::env::var_os("SystemRoot") {
        command.env("SystemRoot", system_root);
    }
    command
}

fn pull(name: &str, profile: &str, token_file: Option<&str>) -> Output {
    envilder(&fake_home(name, token_file))
        .arg(format!("--profile={profile}"))
        .env("AWS_EC2_METADATA_DISABLED", "true")
        .output()
        .expect("the command line runs")
}

fn metadata_service_refusing_tokens() -> String {
    let listener = TcpListener::bind("127.0.0.1:0").expect("a free port");
    let address = listener.local_addr().expect("an address");
    std::thread::spawn(move || {
        for mut stream in listener.incoming().flatten() {
            let request = BufReader::new(&stream);
            request
                .lines()
                .map_while(Result::ok)
                .take_while(|line| !line.is_empty())
                .for_each(drop);
            let _ = stream.write_all(
                b"HTTP/1.1 403 Forbidden\r\ncontent-length: 0\r\nconnection: close\r\n\r\n",
            );
        }
    });
    format!("http://{address}")
}

#[test]
fn Should_NotBlameTheSession_When_TheInstanceMetadataRefusesAToken() {
    // Arrange
    let mut sut = envilder(&fake_home("metadata-refused", None));
    sut.env(
        "AWS_EC2_METADATA_SERVICE_ENDPOINT",
        metadata_service_refusing_tokens(),
    );

    // Act
    let actual = sut.output().expect("the command line runs");

    // Assert
    let stderr = String::from_utf8_lossy(&actual.stderr);
    assert_eq!(actual.status.code(), Some(1), "{stderr}");
    assert!(!stderr.contains("SSO"), "{stderr}");
}

#[test]
fn Should_ReportAnExpiredSession_When_TheCachedTokenIsUnusable() {
    let cases = [
        ("session-missing", "fake-session", None),
        ("session-expired", "fake-session", Some(SESSION_TOKEN_FILE)),
        ("legacy-missing", "fake-legacy", None),
        ("legacy-expired", "fake-legacy", Some(LEGACY_TOKEN_FILE)),
    ];
    for (name, profile, token_file) in cases {
        // Arrange
        let token = token_file;

        // Act
        let actual = pull(name, profile, token);

        // Assert
        let stderr = String::from_utf8_lossy(&actual.stderr);
        assert_eq!(actual.status.code(), Some(1), "{name}: {stderr}");
        assert!(stderr.contains("SSO session expired"), "{name}: {stderr}");
        assert!(stderr.contains(profile), "{name}: {stderr}");
    }
}
