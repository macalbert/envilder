use std::collections::HashMap;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Takes {
    Nothing,
    Value,
    /// A value starting with `-` is almost always the next option, swallowed and later echoed.
    Name,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Listing {
    Listed,
    Hidden,
}

#[derive(Debug)]
pub struct OptionSpec {
    pub flags: &'static str,
    pub long: &'static str,
    pub short: Option<&'static str>,
    pub takes: Takes,
    pub listing: Listing,
    pub description: &'static str,
}

impl OptionSpec {
    pub const fn listed(
        flags: &'static str,
        long: &'static str,
        takes: Takes,
        description: &'static str,
    ) -> Self {
        Self {
            flags,
            long,
            short: None,
            takes,
            listing: Listing::Listed,
            description,
        }
    }

    pub const fn hidden(flags: &'static str, long: &'static str, takes: Takes) -> Self {
        Self {
            flags,
            long,
            short: None,
            takes,
            listing: Listing::Hidden,
            description: "",
        }
    }
}

#[derive(Debug, Default)]
pub struct Options(HashMap<&'static str, Option<String>>);

impl Options {
    pub fn is_set(&self, long: &str) -> bool {
        self.0.contains_key(long)
    }

    pub fn value(&self, long: &str) -> Option<&str> {
        self.0.get(long)?.as_deref()
    }

    pub fn set(&mut self, long: &'static str, value: Option<String>) {
        self.0.insert(long, value);
    }

    pub fn alias(&mut self, from: &str, to: &'static str) {
        if self.is_set(to) {
            return;
        }
        let Some(value) = self.value(from).map(str::to_owned) else {
            return;
        };
        self.set(to, Some(value));
    }
}
