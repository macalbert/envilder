use aws_sdk_ssm::config::SharedHttpClient;
use aws_smithy_http_client::Builder;
use aws_smithy_http_client::tls::rustls_provider::CryptoMode;
use aws_smithy_http_client::tls::{Provider, TlsContext, TrustStore};
use base64::Engine;
use base64::prelude::BASE64_STANDARD;

/// An HTTP client that trusts the bundled roots, only for a machine that has
/// none, as a slim container. The SDK keeps its own client everywhere else.
pub fn client_without_system_roots() -> Option<SharedHttpClient> {
    if !rustls_native_certs::load_native_certs().certs.is_empty() {
        return None;
    }
    let mut trusted = TrustStore::empty();
    for der in webpki_root_certs::TLS_SERVER_ROOT_CERTS {
        trusted.add_pem_certificate(format!(
            "-----BEGIN CERTIFICATE-----\n{}\n-----END CERTIFICATE-----\n",
            BASE64_STANDARD.encode(der)
        ));
    }
    let context = TlsContext::builder()
        .with_trust_store(trusted)
        .build()
        .ok()?;
    let client = Builder::new()
        .tls_provider(Provider::Rustls(CryptoMode::AwsLc))
        .tls_context(context)
        .build_https();
    Some(client)
}
