use serde::{Deserialize, Serialize};

use super::json_endpoint::respond_with;
use crate::domain::provider_configuration::{ProviderProblem, select_provider};

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Request {
    provider: Option<String>,
    vault_url: Option<String>,
    supported_providers: Vec<String>,
}

#[derive(Serialize)]
struct Response {
    provider: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    problem: Option<Problem>,
}

#[derive(Serialize)]
struct Problem {
    kind: &'static str,
    message: String,
}

pub fn respond(request: &[u8]) -> Vec<u8> {
    respond_with(request, |request: Request| {
        let selection = select_provider(
            request.provider.as_deref(),
            request.vault_url.as_deref(),
            &request.supported_providers,
        );
        Response {
            provider: selection.provider,
            problem: selection.problem.map(describe),
        }
    })
}

fn describe(problem: ProviderProblem) -> Problem {
    match problem {
        ProviderProblem::Unsupported(message) => Problem {
            kind: "unsupportedProvider",
            message,
        },
        ProviderProblem::MissingField(message) => Problem {
            kind: "missingField",
            message,
        },
    }
}
