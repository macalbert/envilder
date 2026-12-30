//! The signed assertion a certificate signs in with. `azure_identity` needs
//! OpenSSL for this, so it is signed here with the library TLS already uses.

use std::fmt;
use std::time::{SystemTime, UNIX_EPOCH};

use async_trait::async_trait;
use aws_lc_rs::digest::{SHA256, digest};
use aws_lc_rs::rand::{SecureRandom, SystemRandom};
use aws_lc_rs::signature::{RSA_PSS_SHA256, RsaKeyPair};
use azure_core::http::ClientMethodOptions;
use azure_identity::ClientAssertion;
use base64::Engine;
use base64::prelude::{BASE64_STANDARD, BASE64_URL_SAFE_NO_PAD};
use rustls_pki_types::pem::PemObject;
use rustls_pki_types::{CertificateDer, PrivateKeyDer};
use serde_json::{Value, json};

const LIFETIME_SECONDS: u64 = 600;

/// Whether the certificates travel with the assertion, as subject name and
/// issuer authentication needs.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum CertificateChain {
    Sent,
    Kept,
}

impl CertificateChain {
    pub fn of(setting: Option<String>) -> Self {
        match setting.map(|it| it.to_lowercase()).as_deref() {
            Some("true" | "1") => Self::Sent,
            _ => Self::Kept,
        }
    }
}

pub struct CertificateAssertion {
    key: RsaKeyPair,
    header: Value,
    client: String,
    audience: String,
}

impl fmt::Debug for CertificateAssertion {
    fn fmt(&self, formatter: &mut fmt::Formatter) -> fmt::Result {
        formatter.write_str("CertificateAssertion")
    }
}

impl CertificateAssertion {
    pub fn load(
        path: &str,
        chain: CertificateChain,
        client: &str,
        audience: String,
    ) -> Result<Self, String> {
        let pem = std::fs::read(path).map_err(|error| format!("{error}, open '{path}'"))?;
        let certificates: Vec<CertificateDer> = CertificateDer::pem_slice_iter(&pem)
            .collect::<Result<_, _>>()
            .map_err(|_| format!("No certificate could be read from '{path}'."))?;
        let Some(leaf) = certificates.first() else {
            return Err(format!("No certificate could be read from '{path}'."));
        };
        let thumbprint = BASE64_URL_SAFE_NO_PAD.encode(digest(&SHA256, leaf).as_ref());
        let mut header = json!({ "alg": "PS256", "typ": "JWT", "x5t#S256": thumbprint });
        if chain == CertificateChain::Sent {
            let encoded: Vec<String> = certificates
                .iter()
                .map(|it| BASE64_STANDARD.encode(it))
                .collect();
            header["x5c"] = json!(encoded);
        }
        Ok(Self {
            key: read_key(&pem)
                .ok_or_else(|| format!("No RSA key could be read from '{path}'."))?,
            header,
            client: client.to_owned(),
            audience,
        })
    }

    fn sign(&self) -> Option<String> {
        let now = SystemTime::now().duration_since(UNIX_EPOCH).ok()?.as_secs();
        let random = SystemRandom::new();
        let mut identifier = [0u8; 16];
        random.fill(&mut identifier).ok()?;
        let claims = json!({
            "aud": self.audience,
            "iss": self.client,
            "sub": self.client,
            "jti": BASE64_URL_SAFE_NO_PAD.encode(identifier),
            "nbf": now,
            "exp": now + LIFETIME_SECONDS,
        });
        let encode = |document: &Value| BASE64_URL_SAFE_NO_PAD.encode(document.to_string());
        let signed = format!("{}.{}", encode(&self.header), encode(&claims));
        let mut signature = vec![0; self.key.public_modulus_len()];
        self.key
            .sign(&RSA_PSS_SHA256, &random, signed.as_bytes(), &mut signature)
            .ok()?;
        Some(format!(
            "{signed}.{}",
            BASE64_URL_SAFE_NO_PAD.encode(signature)
        ))
    }
}

fn read_key(pem: &[u8]) -> Option<RsaKeyPair> {
    match PrivateKeyDer::from_pem_slice(pem).ok()? {
        PrivateKeyDer::Pkcs8(key) => RsaKeyPair::from_pkcs8(key.secret_pkcs8_der()).ok(),
        PrivateKeyDer::Pkcs1(key) => RsaKeyPair::from_der(key.secret_pkcs1_der()).ok(),
        _ => None,
    }
}

#[async_trait]
impl ClientAssertion for CertificateAssertion {
    async fn secret(
        &self,
        _options: Option<ClientMethodOptions<'_>>,
    ) -> azure_core::Result<String> {
        self.sign().ok_or_else(|| {
            azure_core::Error::with_message(
                azure_core::error::ErrorKind::Credential,
                "The client assertion could not be signed.",
            )
        })
    }
}
