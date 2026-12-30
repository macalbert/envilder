use serde::{Deserialize, Serialize};

use super::json_endpoint::respond_with;
use crate::domain::environment_variable_name::{
    invalid_environment_variable_name_message, is_valid_environment_variable_name,
};

#[derive(Deserialize)]
struct Request {
    name: String,
}

#[derive(Serialize)]
struct Response {
    #[serde(skip_serializing_if = "Option::is_none")]
    violation: Option<String>,
}

pub fn respond(request: &[u8]) -> Vec<u8> {
    respond_with(request, |Request { name }| Response {
        violation: (!is_valid_environment_variable_name(&name))
            .then(|| invalid_environment_variable_name_message(&name)),
    })
}
