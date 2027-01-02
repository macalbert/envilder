#[derive(Debug, Clone, Copy, Default)]
pub struct Terminal {
    pub stdout_is_tty: bool,
    pub stdout_columns: Option<u16>,
    pub is_windows: bool,
}

pub type Environment<'a> = &'a dyn Fn(&str) -> Option<String>;

/// What the user asked for explicitly.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum RequestedColor {
    Unspecified,
    Always,
    Never,
}

#[derive(Debug, Clone, Copy)]
pub struct ColorSupport {
    pub messages: bool,
    pub help: bool,
}

impl ColorSupport {
    pub fn detect(requested: RequestedColor, terminal: Terminal, environment: Environment) -> Self {
        let messages = colors_messages(requested, terminal, environment);
        Self {
            messages,
            help: messages && colors_help(terminal, environment),
        }
    }
}

fn is_non_empty(environment: Environment, name: &str) -> bool {
    environment(name).is_some_and(|value| !value.is_empty())
}

fn is_dumb(environment: Environment) -> bool {
    environment("TERM").is_some_and(|term| term == "dumb")
}

fn colors_messages(
    requested: RequestedColor,
    terminal: Terminal,
    environment: Environment,
) -> bool {
    if is_non_empty(environment, "NO_COLOR") || requested == RequestedColor::Never {
        return false;
    }
    is_non_empty(environment, "FORCE_COLOR")
        || requested == RequestedColor::Always
        || terminal.is_windows
        || (terminal.stdout_is_tty && !is_dumb(environment))
        || is_non_empty(environment, "CI")
}

fn colors_help(terminal: Terminal, environment: Environment) -> bool {
    let forced_off = is_non_empty(environment, "NO_COLOR")
        || environment("FORCE_COLOR").is_some_and(|value| value == "0" || value == "false");
    if forced_off {
        return false;
    }
    if is_non_empty(environment, "FORCE_COLOR") || environment("CLICOLOR_FORCE").is_some() {
        return true;
    }
    terminal.stdout_is_tty
        && !is_dumb(environment)
        && environment("NO_COLOR").is_none()
        && environment("NODE_DISABLE_COLORS").is_none()
}

pub fn strip_color_codes(text: &str) -> String {
    let mut parts = text.split('\x1b');
    let mut stripped = parts.next().unwrap_or_default().to_owned();
    for part in parts {
        stripped.push_str(part.split_once('m').map_or(part, |(_, rest)| rest));
    }
    stripped
}

#[derive(Debug, Clone, Copy)]
pub enum Palette {
    Ansi,
    Plain,
}

impl Palette {
    pub fn when(enabled: bool) -> Self {
        if enabled {
            return Self::Ansi;
        }
        Self::Plain
    }

    pub fn bold(self, text: &str) -> String {
        self.paint("\x1b[1m", "\x1b[22m", "\x1b[22m\x1b[1m", text)
    }

    pub fn dim(self, text: &str) -> String {
        self.paint("\x1b[2m", "\x1b[22m", "\x1b[22m\x1b[2m", text)
    }

    pub fn red(self, text: &str) -> String {
        self.color("\x1b[31m", text)
    }

    pub fn green(self, text: &str) -> String {
        self.color("\x1b[32m", text)
    }

    pub fn yellow(self, text: &str) -> String {
        self.color("\x1b[33m", text)
    }

    pub fn blue(self, text: &str) -> String {
        self.color("\x1b[34m", text)
    }

    pub fn magenta(self, text: &str) -> String {
        self.color("\x1b[35m", text)
    }

    pub fn cyan(self, text: &str) -> String {
        self.color("\x1b[36m", text)
    }

    fn color(self, open: &str, text: &str) -> String {
        self.paint(open, "\x1b[39m", open, text)
    }

    fn paint(self, open: &str, close: &str, reopen: &str, text: &str) -> String {
        match self {
            Self::Plain => text.to_owned(),
            Self::Ansi => format!("{open}{}{close}", text.replace(close, reopen)),
        }
    }
}
