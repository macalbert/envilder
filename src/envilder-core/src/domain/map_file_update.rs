use super::environment_variable_name::is_ecmascript_whitespace;
use super::json_document::{JsonObject, JsonValue};
use super::map_file::config_of;
use super::map_file_target::{MapFileTarget, resolve_map_file_target};
use super::provider_configuration::DEFAULT_PROVIDER;

pub const MAP_FILE_SCHEMA_URL: &str = "https://envilder.com/schema/map-file.v1.json";

const DEFAULT_INDENT: &str = "  ";

pub struct MapFileUpdate {
    pub key: String,
    pub secret_path: String,
    pub target: MapFileTarget,
    pub map_file: String,
}

#[derive(Debug, PartialEq)]
pub enum MapFileUpdateDecision {
    Create(String),
    Append(String),
    Unchanged,
    Conflict,
    InvalidJson,
    InvalidConfig(String),
    TargetMismatch(MapFileTarget),
}

struct Layout<'a> {
    indent: &'a str,
    newline: &'static str,
    has_trailing_newline: bool,
}

const NEW_FILE_LAYOUT: Layout<'static> = Layout {
    indent: DEFAULT_INDENT,
    newline: "\n",
    has_trailing_newline: true,
};

/// How recording `key` -> `secret_path` changes a map file.
///
/// A file that targets somewhere else than the push is left alone, and that
/// outranks a conflicting mapping, because the mapping then describes another
/// secret store.
pub fn decide_map_file_update(
    existing_content: Option<&str>,
    update: &MapFileUpdate,
) -> MapFileUpdateDecision {
    let Some(content) = existing_content else {
        return MapFileUpdateDecision::Create(serialize(&new_file(update), &NEW_FILE_LAYOUT));
    };
    let Some(JsonValue::Object(entries)) = JsonValue::parse(content) else {
        return MapFileUpdateDecision::InvalidJson;
    };
    append(content, entries, update)
}

fn append(content: &str, mut entries: JsonObject, update: &MapFileUpdate) -> MapFileUpdateDecision {
    let document = JsonValue::Object(entries.clone());
    let file_target = match resolve_map_file_target(&config_of(&document)) {
        Ok(target) => target,
        Err(problem) => return MapFileUpdateDecision::InvalidConfig(problem),
    };
    if !file_target.is_same_as(&update.target) {
        return MapFileUpdateDecision::TargetMismatch(file_target);
    }
    let secret_path = JsonValue::from(update.secret_path.as_str());
    if let Some(mapped) = entries.get(&update.key) {
        if *mapped == secret_path {
            return MapFileUpdateDecision::Unchanged;
        }
        return MapFileUpdateDecision::Conflict;
    }
    entries.insert(update.key.encode_utf16().collect(), secret_path);
    let updated = JsonValue::Object(entries);
    MapFileUpdateDecision::Append(serialize(&updated, &detect_layout(content)))
}

fn new_file(update: &MapFileUpdate) -> JsonValue {
    let mut file = JsonObject::default();
    let mut add = |key: &str, value: JsonValue| file.insert(key.encode_utf16().collect(), value);
    if !is_covered_by_schema_store(&update.map_file) {
        add("$schema", MAP_FILE_SCHEMA_URL.into());
    }
    if update.target.provider != DEFAULT_PROVIDER {
        add("$config", new_config(&update.target));
    }
    add(&update.key, update.secret_path.as_str().into());
    JsonValue::Object(file)
}

fn new_config(target: &MapFileTarget) -> JsonValue {
    let provider = JsonValue::from(target.provider.as_str());
    let Some(vault_url) = target.vault_url.as_deref().filter(|url| !url.is_empty()) else {
        return JsonValue::from([("provider", provider)]);
    };
    JsonValue::from([("provider", provider), ("vaultUrl", vault_url.into())])
}

// SchemaStore associates `envilder.json` and `envilder.*.json` with the schema,
// so editors validate those without a `$schema` key.
fn is_covered_by_schema_store(map_file: &str) -> bool {
    let file_name = map_file.rsplit(['\\', '/']).next().unwrap_or(map_file);
    let Some(middle) = file_name
        .strip_prefix("envilder")
        .and_then(|rest| rest.strip_suffix(".json"))
    else {
        return false;
    };
    middle.is_empty()
        || middle
            .strip_prefix('.')
            .is_some_and(|segments| segments.split('.').all(|segment| !segment.is_empty()))
}

fn detect_layout(content: &str) -> Layout<'_> {
    Layout {
        indent: content
            .split('\n')
            .skip(1)
            .find_map(indent_of)
            .unwrap_or(DEFAULT_INDENT),
        newline: newline_of(content),
        has_trailing_newline: content.ends_with('\n'),
    }
}

fn newline_of(content: &str) -> &'static str {
    match content.contains("\r\n") {
        true => "\r\n",
        false => "\n",
    }
}

fn indent_of(line: &str) -> Option<&str> {
    let text = line.trim_start_matches([' ', '\t']);
    let indent = &line[..line.len() - text.len()];
    let has_text = text.starts_with(|it| !is_ecmascript_whitespace(it));
    (!indent.is_empty() && has_text).then_some(indent)
}

fn serialize(document: &JsonValue, layout: &Layout<'_>) -> String {
    let body = document
        .to_pretty_string(layout.indent)
        .replace('\n', layout.newline);
    if layout.has_trailing_newline {
        return body + layout.newline;
    }
    body
}
