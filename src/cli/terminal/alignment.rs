pub const LABEL_WIDTH: usize = 20;

const RULE_WIDTH: usize = 60;

pub fn rule() -> String {
    "\u{2501}".repeat(RULE_WIDTH)
}

pub fn pad(text: &str, width: usize) -> String {
    format!("{text}{}", " ".repeat(width.saturating_sub(width_of(text))))
}

pub fn widest<'a>(texts: impl Iterator<Item = &'a String>) -> usize {
    texts.map(|text| width_of(text)).max().unwrap_or(0)
}

fn width_of(text: &str) -> usize {
    text.encode_utf16().count()
}
