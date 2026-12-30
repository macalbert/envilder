//! How secrets look in messages. Lengths are UTF-16 units, as in JavaScript.

const SHOWN_TAIL: usize = 3;
const PATH_LENGTH_TO_HIDE: usize = 3;
const VALUE_LENGTH_TO_HIDE: usize = 10;

pub fn mask_secret_path(path: &[u16]) -> Vec<u16> {
    mask(path, PATH_LENGTH_TO_HIDE)
}

pub fn mask_secret_value(value: &[u16]) -> Vec<u16> {
    mask(value, VALUE_LENGTH_TO_HIDE)
}

fn mask(text: &[u16], length_to_hide: usize) -> Vec<u16> {
    let shown = match text.len() > length_to_hide {
        true => SHOWN_TAIL,
        false => 0,
    };
    let hidden = text.len() - shown;
    let mut masked = vec![u16::from(b'*'); hidden];
    masked.extend_from_slice(&text[hidden..]);
    masked
}
