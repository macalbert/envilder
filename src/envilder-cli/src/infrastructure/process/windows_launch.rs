//! Follows cross-spawn, which the Node.js CLI uses.

use std::path::Path;

const SHEBANG_BYTES_LIMIT: usize = 150;
const META_CHARACTERS: &str = "()][!^\"`<>&|;, *?";

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Launch {
    Program {
        path: String,
        arguments: Vec<String>,
    },
    Shell {
        command_line: String,
        is_resolved: bool,
    },
}

/// A line break would end the command for `cmd.exe`, and nothing escapes it.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct LineBreak;

pub struct Search<'a> {
    pub path: &'a str,
    pub path_extensions: &'a str,
    pub current_directory: &'a str,
    pub is_file: &'a dyn Fn(&Path) -> bool,
    pub read_start: &'a dyn Fn(&Path) -> Option<Vec<u8>>,
}

pub fn plan(program: &str, arguments: &[String], search: &Search) -> Result<Launch, LineBreak> {
    // File names cannot contain quotes, and cmd.exe ignores them in names.
    let mut command = program.replace('"', "");
    let mut arguments = arguments.to_vec();
    let file = search.resolve(&command);
    let mut target = file.clone();
    if let Some((script, interpreter)) = file.and_then(|it| search.shebang_of(it)) {
        target = search.resolve(&interpreter);
        arguments.insert(0, script);
        command = interpreter;
    }

    if let Some(path) = target.as_ref().filter(|it| is_started_directly(it)) {
        return Ok(Launch::Program {
            path: path.clone(),
            arguments,
        });
    }
    let command_line = shell_command_line(&command, target.as_deref(), &arguments, search)?;
    Ok(Launch::Shell {
        command_line,
        is_resolved: target.is_some(),
    })
}

fn is_started_directly(path: &str) -> bool {
    has_extension(path, &[".com", ".exe"]) || is_batch_file(path)
}

fn is_batch_file(path: &str) -> bool {
    has_extension(trim_trailing_dots_and_spaces(path), &[".bat", ".cmd"])
}

fn has_extension(path: &str, extensions: &[&str]) -> bool {
    let path = path.to_ascii_lowercase();
    extensions.iter().any(|it| path.ends_with(it))
}

/// Windows drops them from file names, so `foo.bat ` runs `foo.bat`.
fn trim_trailing_dots_and_spaces(name: &str) -> &str {
    name.trim_end_matches(|it: char| it == '.' || it.is_whitespace())
}

impl Search<'_> {
    fn resolve(&self, command: &str) -> Option<String> {
        self.find(command, self.path_extensions)
            .or_else(|| self.find(command, ";"))
    }

    fn find(&self, command: &str, path_extensions: &str) -> Option<String> {
        let folders: Vec<&str> = if command.contains(['/', '\\']) {
            vec![""]
        } else {
            std::iter::once(self.current_directory)
                .chain(self.path.split(';'))
                .collect()
        };
        let mut extensions: Vec<&str> = path_extensions.split(';').collect();
        if command.contains('.') && extensions.first().is_some_and(|it| !it.is_empty()) {
            extensions.insert(0, "");
        }
        folders.into_iter().find_map(|folder| {
            let base = self.absolute(&join(unquoted(folder), command));
            extensions
                .iter()
                .map(|extension| format!("{base}{extension}"))
                .find(|candidate| {
                    ends_with_one_of(candidate, path_extensions)
                        && (self.is_file)(Path::new(candidate))
                })
        })
    }

    fn absolute(&self, path: &str) -> String {
        let path = path.replace('/', r"\");
        let has_drive = path.as_bytes().get(1) == Some(&b':');
        if has_drive || split_share(&path).is_some() {
            return normalize(&path);
        }
        if path.starts_with('\\') {
            let current_directory = self.current_directory.replace('/', r"\");
            let (root, _) = split_root(&current_directory);
            return normalize(&join(&root, &path));
        }
        normalize(&join(self.current_directory, &path))
    }

    fn shebang_of(&self, file: String) -> Option<(String, String)> {
        let mut start = (self.read_start)(Path::new(&file))?;
        start.truncate(SHEBANG_BYTES_LIMIT);
        let start = String::from_utf8_lossy(&start);
        let line = start.split(['\n', '\r']).next()?.strip_prefix("#!")?;
        let mut words = line.strip_prefix(' ').unwrap_or(line).split(' ');
        let binary = words.next()?.rsplit('/').next()?;
        let argument = words.next().filter(|it| !it.is_empty());
        let interpreter = match (binary, argument) {
            ("env", argument) => argument?.to_owned(),
            (binary, Some(argument)) => format!("{binary} {argument}"),
            (binary, None) => binary.to_owned(),
        };
        (!interpreter.is_empty()).then_some((file, interpreter))
    }
}

/// The last pass accepts any file, as an empty entry of `PATHEXT` does.
fn ends_with_one_of(candidate: &str, path_extensions: &str) -> bool {
    let candidate = candidate.to_ascii_lowercase();
    path_extensions
        .split(';')
        .any(|it| candidate.ends_with(&it.to_ascii_lowercase()))
}

fn unquoted(folder: &str) -> &str {
    folder
        .strip_prefix('"')
        .and_then(|it| it.strip_suffix('"'))
        .unwrap_or(folder)
}

fn join(folder: &str, name: &str) -> String {
    if folder.is_empty() {
        return name.to_owned();
    }
    let folder = folder.trim_end_matches(['\\', '/']);
    format!(r"{folder}\{name}")
}

fn normalize(path: &str) -> String {
    let path = path.replace('/', r"\");
    let (root, rest) = split_root(&path);
    let mut segments: Vec<&str> = Vec::new();
    for segment in rest.split('\\') {
        let can_go_up = segments.last().is_some_and(|it| *it != "..");
        match segment {
            "" | "." => {}
            ".." if can_go_up => {
                segments.pop();
            }
            ".." if root.ends_with('\\') => {}
            _ => segments.push(segment),
        }
    }
    let mut normalized = format!("{root}{}", segments.join(r"\"));
    if normalized.is_empty() {
        return ".".to_owned();
    }
    if rest.ends_with('\\') && !normalized.ends_with('\\') {
        normalized.push('\\');
    }
    normalized
}

fn split_root(path: &str) -> (String, &str) {
    if let Some(split) = split_share(path) {
        return split;
    }
    let length = match path.as_bytes() {
        [_, b':', b'\\', ..] => 3,
        [_, b':', ..] => 2,
        [b'\\', ..] => 1,
        _ => 0,
    };
    let (root, rest) = path.split_at(length);
    (root.to_owned(), rest)
}

fn split_share(path: &str) -> Option<(String, &str)> {
    let (server, rest) = path.strip_prefix(r"\\")?.split_once('\\')?;
    let rest = rest.trim_start_matches('\\');
    let (share, rest) = rest.split_at(rest.find('\\').unwrap_or(rest.len()));
    let is_share = !server.is_empty() && !share.is_empty();
    is_share.then(|| (format!(r"\\{server}\{share}\"), rest))
}

fn shell_command_line(
    command: &str,
    target: Option<&str>,
    arguments: &[String],
    search: &Search,
) -> Result<String, LineBreak> {
    let command = normalize(command);
    if arguments
        .iter()
        .chain([&command])
        .any(|it| it.contains(['\r', '\n']))
    {
        return Err(LineBreak);
    }

    // Unresolved, cmd.exe may still find a batch file under the trimmed name.
    let found_by_cmd = || {
        let trimmed = trim_trailing_dots_and_spaces(&command);
        if trimmed == command {
            return is_batch_file(&command);
        }
        let file = search.resolve(trimmed);
        is_batch_file(file.as_deref().unwrap_or(trimmed))
    };
    let is_batch = target.map_or_else(found_by_cmd, is_batch_file);

    let mut words = vec![format!("\"{}\"", escape_percent(&command))];
    words.extend(arguments.iter().map(|argument| {
        if is_batch {
            return escape_percent(&quote(argument, "\"\""));
        }
        escape_percent(&escape_meta_characters(&quote(argument, "\\\"")))
    }));
    Ok(words.join(" "))
}

/// The Microsoft C runtime reads backslashes as special only before a quote.
fn quote(argument: &str, escaped_quote: &str) -> String {
    let mut quoted = String::from('"');
    let mut backslashes = 0;
    for character in argument.chars() {
        if character == '\\' {
            backslashes += 1;
            continue;
        }
        if character == '"' {
            quoted.push_str(&r"\".repeat(backslashes * 2));
            quoted.push_str(escaped_quote);
            backslashes = 0;
            continue;
        }
        quoted.push_str(&r"\".repeat(backslashes));
        quoted.push(character);
        backslashes = 0;
    }
    quoted.push_str(&r"\".repeat(backslashes * 2));
    quoted.push('"');
    quoted
}

fn escape_meta_characters(text: &str) -> String {
    let mut escaped = String::new();
    for character in text.chars() {
        if META_CHARACTERS.contains(character) {
            escaped.push('^');
        }
        escaped.push(character);
    }
    escaped
}

/// `%VAR%` expands even escaped; an empty substring of `%cd%` breaks it.
fn escape_percent(text: &str) -> String {
    text.replace('%', "%%cd:~,%")
}
