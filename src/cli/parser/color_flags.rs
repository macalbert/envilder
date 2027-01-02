use crate::terminal::style::RequestedColor;

/// Looks at every argument, even those meant for another program: Node.js libraries do the same.
pub fn requested_color(arguments: &[String]) -> RequestedColor {
    let has_argument = |flag: &str| arguments.iter().any(|argument| argument == flag);
    if has_argument("--no-color") {
        return RequestedColor::Never;
    }
    if has_argument("--color") {
        return RequestedColor::Always;
    }
    RequestedColor::Unspecified
}
