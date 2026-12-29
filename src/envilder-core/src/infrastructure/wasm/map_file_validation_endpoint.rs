//! The JSON contract the WebAssembly host speaks: a request in, violations out.

use serde::{Deserialize, Serialize};

use crate::application::validate_map_file::validate_map_file_command::ValidateMapFileCommand;
use crate::application::validate_map_file::validate_map_file_command_handler::ValidateMapFileCommandHandler;
use crate::domain::map_file_validator::{MapFileValidationContext, ProviderOverrides};

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Request {
    map_path: String,
    content: String,
    #[serde(default)]
    overrides: Overrides,
    supported_providers: Vec<String>,
}

#[derive(Default, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Overrides {
    provider: Option<String>,
    profile: Option<String>,
    vault_url: Option<String>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
enum Response {
    Violations(Vec<Violation>),
    Error(String),
}

#[derive(Serialize)]
struct Violation {
    key: String,
    message: String,
}

/// Answers `{"violations": [...]}`, or `{"error": "..."}` when the host sent a
/// request that does not follow the contract.
pub fn respond(request: &[u8]) -> Vec<u8> {
    let response = match serde_json::from_slice::<Request>(request) {
        Ok(request) => Response::Violations(validate(request)),
        // The category only: the parser's message can quote the request.
        Err(error) => Response::Error(format!(
            "Invalid validation request ({:?} error)",
            error.classify()
        )),
    };
    serde_json::to_vec(&response).expect("a response only holds strings")
}

fn validate(request: Request) -> Vec<Violation> {
    let command = ValidateMapFileCommand {
        map_path: request.map_path,
        content: request.content,
        context: MapFileValidationContext {
            overrides: ProviderOverrides {
                provider: request.overrides.provider,
                profile: request.overrides.profile,
                vault_url: request.overrides.vault_url,
            },
            supported_providers: request.supported_providers,
        },
    };
    ValidateMapFileCommandHandler
        .handle(&command)
        .into_iter()
        .map(|violation| Violation {
            key: violation.key,
            message: violation.message,
        })
        .collect()
}
