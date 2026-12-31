pub fn failure_detail(error: &azure_core::Error) -> String {
    let message = error.to_string();
    let message = message
        .split_once(" authentication failed.")
        .map_or(message.as_str(), |(_, rest)| rest);
    let message = message
        .split_once("\nTo troubleshoot")
        .map_or(message, |(detail, _)| detail);
    message.trim().to_owned()
}
