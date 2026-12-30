/// Whether every common `.env` reader loads a line with this valid name.
pub fn is_portable_env_file_name(name: &str) -> bool {
    !name.is_empty()
        && name
            .chars()
            .all(|it| it.is_ascii_alphanumeric() || matches!(it, '_' | '.' | '-'))
}

pub fn non_portable_env_file_names_message(names: &[&str]) -> String {
    let quoted: Vec<String> = names.iter().map(|name| format!("\"{name}\"")).collect();
    format!(
        "{} contain \"/\": envilder writes and reads them back, but dotenv for Node.js skips \
         those lines and a POSIX shell cannot source them. If your app reads the .env file with \
         one of those, use \"envilder exec\" or rename them with \"__\" (Database__Password)",
        quoted.join(", ")
    )
}
