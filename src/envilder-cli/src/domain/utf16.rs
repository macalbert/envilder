//! The core reads text as JavaScript does, in UTF-16 units.

pub fn units(text: &str) -> Vec<u16> {
    text.encode_utf16().collect()
}

pub fn text(units: &[u16]) -> String {
    String::from_utf16_lossy(units)
}
