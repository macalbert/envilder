use serde::{Deserialize, Serialize};

use super::json_endpoint::respond_with;
use crate::domain::child_environment::{
    Platform, find_case_collision_problem, find_overridden_variables,
};
use crate::domain::exec_exit_code::{ChildExit, exit_code_for_child};
use crate::domain::secret_resolution::find_unsettable_value_problem;

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct OverrideRequest {
    inherited_names: Vec<String>,
    resolved_names: Vec<String>,
    platform: String,
}

#[derive(Serialize)]
struct Overrides {
    overridden: Vec<String>,
}

#[derive(Deserialize)]
struct CollisionRequest {
    names: Vec<String>,
    platform: String,
}

#[derive(Deserialize)]
struct ValueRequest {
    variables: Vec<Variable>,
}

#[derive(Deserialize)]
struct Variable {
    name: String,
    value: String,
}

#[derive(Serialize)]
struct Finding {
    #[serde(skip_serializing_if = "Option::is_none")]
    problem: Option<String>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct ExitRequest {
    code: Option<i64>,
    signal_number: Option<i64>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct ExitCode {
    exit_code: i64,
}

pub fn respond_with_overridden_variables(request: &[u8]) -> Vec<u8> {
    respond_with(request, |request: OverrideRequest| Overrides {
        overridden: find_overridden_variables(
            &request.inherited_names,
            &request.resolved_names,
            Platform::from_node_name(&request.platform),
        ),
    })
}

pub fn respond_with_case_collisions(request: &[u8]) -> Vec<u8> {
    respond_with(request, |request: CollisionRequest| Finding {
        problem: find_case_collision_problem(
            &request.names,
            Platform::from_node_name(&request.platform),
        ),
    })
}

pub fn respond_with_unsettable_value(request: &[u8]) -> Vec<u8> {
    respond_with(request, |request: ValueRequest| Finding {
        problem: find_unsettable_value_problem(
            request
                .variables
                .iter()
                .map(|it| (it.name.as_str(), it.value.as_str())),
        ),
    })
}

pub fn respond_with_exit_code(request: &[u8]) -> Vec<u8> {
    respond_with(request, |request: ExitRequest| {
        let exit = match (request.code, request.signal_number) {
            (Some(code), _) => ChildExit::Code(code),
            (None, Some(number)) => ChildExit::Signal(number),
            (None, None) => ChildExit::Unknown,
        };
        ExitCode {
            exit_code: exit_code_for_child(exit),
        }
    })
}
