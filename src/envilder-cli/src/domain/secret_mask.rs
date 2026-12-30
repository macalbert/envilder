const TAIL: usize = 3;
const MIN_LENGTH_TO_SHOW_PATH_TAIL: usize = 3;
const MIN_LENGTH_TO_SHOW_VALUE_TAIL: usize = 10;

pub fn mask_secret_path(path: &str) -> String {
    mask(path, MIN_LENGTH_TO_SHOW_PATH_TAIL)
}

pub fn mask_secret_value(value: &str) -> String {
    mask(value, MIN_LENGTH_TO_SHOW_VALUE_TAIL)
}

/// Lengths are UTF-16 units, as in JavaScript.
fn mask(text: &str, min_length_to_show_tail: usize) -> String {
    let units: Vec<u16> = text.encode_utf16().collect();
    if units.len() <= min_length_to_show_tail {
        return "*".repeat(units.len());
    }
    let (hidden, tail) = units.split_at(units.len() - TAIL);
    "*".repeat(hidden.len()) + &String::from_utf16_lossy(tail)
}
