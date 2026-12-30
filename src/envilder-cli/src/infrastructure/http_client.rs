use std::error::Error;
use std::time::Duration;

use reqwest::{Certificate, Client, ClientBuilder, redirect};

const CONNECT_TIMEOUT: Duration = Duration::from_secs(10);
const REQUEST_TIMEOUT: Duration = Duration::from_secs(30);

fn builder() -> ClientBuilder {
    Client::builder()
        .connect_timeout(CONNECT_TIMEOUT)
        .timeout(REQUEST_TIMEOUT)
        .redirect(redirect::Policy::none())
}

/// Trusts the roots of the machine. A machine without any, as a slim container,
/// trusts the bundled ones, as Node.js does with its own.
pub fn http_client() -> Result<Client, String> {
    builder()
        .build()
        .or_else(|_| builder().tls_certs_only(bundled_roots()).build())
        .map_err(|error| {
            format!(
                "Could not start the HTTPS client: {}. Install the CA certificates of the \
                 system or point SSL_CERT_FILE to them.",
                root_cause(&error)
            )
        })
}

fn bundled_roots() -> impl Iterator<Item = Certificate> {
    webpki_root_certs::TLS_SERVER_ROOT_CERTS
        .iter()
        .filter_map(|der| Certificate::from_der(der).ok())
}

fn root_cause(error: &(dyn Error + 'static)) -> String {
    let mut cause = error;
    while let Some(source) = cause.source() {
        cause = source;
    }
    cause.to_string()
}
