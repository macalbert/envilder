use serde::{Deserialize, Serialize};

use super::json_endpoint::respond_with;
use crate::domain::github_actions::{inert_log_line, mask_command};

#[derive(Deserialize)]
struct MaskRequest {
    value: String,
}

#[derive(Serialize)]
struct Command {
    command: String,
}

#[derive(Deserialize)]
struct LogRequest {
    message: String,
}

#[derive(Serialize)]
struct Line {
    line: String,
}

pub fn respond_with_mask_command(request: &[u8]) -> Vec<u8> {
    respond_with(request, |MaskRequest { value }| Command {
        command: mask_command(&value),
    })
}

pub fn respond_with_log_line(request: &[u8]) -> Vec<u8> {
    respond_with(request, |LogRequest { message }| Line {
        line: inert_log_line(&message),
    })
}
