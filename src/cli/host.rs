use envilder_core::domain::ports::file_store::FileStore;
use envilder_core::domain::ports::process_runner::ProcessRunner;
use envilder_core::domain::ports::secret_provider::SecretProviderFactory;
use envilder_core::domain::ports::sso_login::SsoLogin;

use crate::terminal::console::Console;
use crate::terminal::style::{Environment, Terminal};

pub struct Host<'a> {
    pub arguments: &'a [String],
    pub terminal: Terminal,
    pub environment: Environment<'a>,
    pub files: &'a dyn FileStore,
    pub providers: &'a dyn SecretProviderFactory,
    pub processes: &'a dyn ProcessRunner,
    pub console: &'a dyn Console,
    pub sign_in: &'a dyn SsoLogin,
}
