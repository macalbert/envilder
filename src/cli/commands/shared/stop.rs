use envilder_core::domain::envilder_error::EnvilderError;

pub enum Stop {
    Error(EnvilderError),
    /// The user already read why.
    Reported,
    Interrupted,
}

impl From<EnvilderError> for Stop {
    fn from(error: EnvilderError) -> Self {
        Self::Error(error)
    }
}
