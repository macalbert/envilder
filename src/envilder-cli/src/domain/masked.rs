use envilder_core::domain::secret_mask::{mask_secret_path, mask_secret_value};

use super::utf16::{text, units};

pub fn masked_path(path: &str) -> String {
    text(&mask_secret_path(&units(path)))
}

pub fn masked_value(value: &str) -> String {
    text(&mask_secret_value(&units(value)))
}
