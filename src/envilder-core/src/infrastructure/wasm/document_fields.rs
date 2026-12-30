use crate::domain::json_document::JsonValue;

pub fn items<'a>(document: &'a JsonValue, field: &str) -> Option<&'a [JsonValue]> {
    let JsonValue::Array(items) = document.get(field)? else {
        return None;
    };
    Some(items)
}

pub fn text<'a>(document: &'a JsonValue, field: &str) -> Option<&'a [u16]> {
    let JsonValue::Text(text) = document.get(field)? else {
        return None;
    };
    Some(text)
}

pub fn owned_text(document: &JsonValue, field: &str) -> Option<Vec<u16>> {
    text(document, field).map(<[u16]>::to_vec)
}

pub fn lossy_text(document: &JsonValue, field: &str) -> Option<String> {
    text(document, field).map(String::from_utf16_lossy)
}

/// An absent field is allowed; one of another type is not.
pub fn optional_text(document: &JsonValue, field: &str) -> Option<Option<Vec<u16>>> {
    if document.get(field).is_none() {
        return Some(None);
    }
    owned_text(document, field).map(Some)
}
