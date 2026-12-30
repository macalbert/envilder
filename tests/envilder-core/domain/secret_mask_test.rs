#![allow(non_snake_case)]

use envilder_core::domain::secret_mask::{mask_secret_path, mask_secret_value};

fn utf16(text: &str) -> Vec<u16> {
    text.encode_utf16().collect()
}

#[test]
fn Should_ShowTheLastThreeUnits_When_ValueIsLongerThanTen() {
    // Act
    let actual = mask_secret_value(&utf16("abcdefghijk"));

    // Assert
    assert_eq!(actual, utf16("********ijk"));
}

#[test]
fn Should_HideEverything_When_ValueHasTenUnitsOrFewer() {
    // Act
    let actual = mask_secret_value(&utf16("abcdefghij"));

    // Assert
    assert_eq!(actual, utf16("**********"));
}

#[test]
fn Should_ShowTheLastThreeUnits_When_PathIsLongerThanThree() {
    // Act
    let actual = mask_secret_path(&utf16("/app/key"));

    // Assert
    assert_eq!(actual, utf16("*****key"));
}

#[test]
fn Should_CountUtf16Units_When_TextHasSurrogatePairs() {
    // Act
    let actual = mask_secret_path(&utf16("\u{1F512}\u{1F512}"));

    // Assert
    assert_eq!(actual, [u16::from(b'*'), 0xdd12, 0xd83d, 0xdd12]);
}
