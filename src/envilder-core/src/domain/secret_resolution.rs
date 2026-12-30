use super::secret_mask::mask_secret_path;

#[derive(Debug, Clone, Copy, PartialEq)]
pub enum UnresolvedReason {
    NotFound,
    Empty,
}

impl UnresolvedReason {
    pub fn of(value: Option<&[u16]>) -> Option<Self> {
        match value {
            None => Some(Self::NotFound),
            Some([]) => Some(Self::Empty),
            Some(_) => None,
        }
    }
}

#[derive(Debug, Clone, PartialEq)]
pub struct UnresolvedSecretDescription {
    pub masked_path: Vec<u16>,
    pub failure_reason: &'static str,
    pub skipped_note: Vec<u16>,
}

pub fn describe_unresolved_secret(
    path: &[u16],
    reason: UnresolvedReason,
) -> UnresolvedSecretDescription {
    let masked_path = mask_secret_path(path);
    let (failure_reason, finding) = match reason {
        UnresolvedReason::NotFound => ("not found", "secret not found"),
        UnresolvedReason::Empty => ("empty", "no value found"),
    };
    let skipped_note = [
        utf16(&format!("{finding} (path: ")),
        masked_path.clone(),
        utf16(") \u{2014} skipped"),
    ]
    .concat();
    UnresolvedSecretDescription {
        masked_path,
        failure_reason,
        skipped_note,
    }
}

pub fn find_unsettable_value_problem<'a>(
    secrets: impl IntoIterator<Item = (&'a str, &'a str)>,
) -> Option<String> {
    secrets
        .into_iter()
        .find(|(_, value)| value.contains('\0'))
        .map(|(variable, _)| {
            format!(
                "Secret for {variable} contains a NUL byte and cannot be passed \
                 as an environment variable."
            )
        })
}

fn utf16(text: &str) -> Vec<u16> {
    text.encode_utf16().collect()
}
