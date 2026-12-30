use serde::{Deserialize, Serialize};
use serde_json::Value;

use super::json_endpoint::respond_with;
use crate::domain::json_document::JsonValue;
use crate::domain::map_file_target::{MapFileTarget, resolve_map_file_target};
use crate::domain::map_file_update::{
    MapFileUpdate, MapFileUpdateDecision, decide_map_file_update,
};

#[derive(Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
struct Target {
    provider: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    vault_url: Option<String>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct DecisionRequest {
    existing_content: Option<String>,
    key: String,
    secret_path: String,
    target: Target,
    map_file: String,
}

#[derive(Serialize)]
#[serde(
    tag = "kind",
    rename_all = "camelCase",
    rename_all_fields = "camelCase"
)]
enum Decision {
    Create { content: String },
    Append { content: String },
    Unchanged,
    Conflict,
    InvalidJson,
    InvalidConfig { message: String },
    TargetMismatch { file_target: Target },
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
enum TargetResponse {
    Target(Target),
    Problem(String),
}

pub fn respond_with_target(request: &[u8]) -> Vec<u8> {
    respond_with(request, |config: Value| {
        match resolve_map_file_target(&JsonValue::from(&config)) {
            Ok(target) => TargetResponse::Target(target.into()),
            Err(problem) => TargetResponse::Problem(problem),
        }
    })
}

pub fn respond_with_decision(request: &[u8]) -> Vec<u8> {
    respond_with(request, |request: DecisionRequest| {
        let update = MapFileUpdate {
            key: request.key,
            secret_path: request.secret_path,
            target: MapFileTarget {
                provider: request.target.provider,
                vault_url: request.target.vault_url,
            },
            map_file: request.map_file,
        };
        Decision::from(decide_map_file_update(
            request.existing_content.as_deref(),
            &update,
        ))
    })
}

impl From<MapFileTarget> for Target {
    fn from(target: MapFileTarget) -> Self {
        Self {
            provider: target.provider,
            vault_url: target.vault_url,
        }
    }
}

impl From<MapFileUpdateDecision> for Decision {
    fn from(decision: MapFileUpdateDecision) -> Self {
        match decision {
            MapFileUpdateDecision::Create(content) => Self::Create { content },
            MapFileUpdateDecision::Append(content) => Self::Append { content },
            MapFileUpdateDecision::Unchanged => Self::Unchanged,
            MapFileUpdateDecision::Conflict => Self::Conflict,
            MapFileUpdateDecision::InvalidJson => Self::InvalidJson,
            MapFileUpdateDecision::InvalidConfig(message) => Self::InvalidConfig { message },
            MapFileUpdateDecision::TargetMismatch(target) => Self::TargetMismatch {
                file_target: target.into(),
            },
        }
    }
}
