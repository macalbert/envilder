use std::collections::{HashMap, HashSet};

/// How a platform compares environment variable names.
#[derive(Debug, Clone, Copy, PartialEq)]
pub enum Platform {
    Windows,
    Posix,
}

impl Platform {
    /// Reads the value of `process.platform` in Node.js.
    pub fn from_node_name(name: &str) -> Self {
        match name {
            "win32" => Self::Windows,
            _ => Self::Posix,
        }
    }

    fn name_key(self, name: &str) -> String {
        match self {
            Self::Windows => name.to_uppercase(),
            Self::Posix => name.to_owned(),
        }
    }
}

#[derive(Debug, Clone, PartialEq)]
pub struct ChildEnvironment<Value> {
    pub variables: Vec<(String, Value)>,
    /// Names of inherited variables replaced by a resolved one.
    pub overridden: Vec<String>,
}

/// The inherited environment plus the resolved secrets; the map file wins.
pub fn compose_child_environment<Value>(
    inherited: Vec<(String, Value)>,
    resolved: Vec<(String, Value)>,
    platform: Platform,
) -> ChildEnvironment<Value> {
    let overridden =
        find_overridden_variables(&names_of(&inherited), &names_of(&resolved), platform);
    let replaced: HashSet<&String> = overridden.iter().collect();
    let variables = inherited
        .into_iter()
        .filter(|(name, _)| !replaced.contains(name))
        .chain(resolved)
        .collect();
    ChildEnvironment {
        variables,
        overridden,
    }
}

pub fn find_overridden_variables(
    inherited: &[impl AsRef<str>],
    resolved: &[impl AsRef<str>],
    platform: Platform,
) -> Vec<String> {
    let resolved: HashSet<String> = resolved
        .iter()
        .map(|name| platform.name_key(name.as_ref()))
        .collect();
    inherited
        .iter()
        .map(AsRef::as_ref)
        .filter(|name| resolved.contains(&platform.name_key(name)))
        .map(str::to_owned)
        .collect()
}

fn names_of<Value>(variables: &[(String, Value)]) -> Vec<&str> {
    variables.iter().map(|(name, _)| name.as_str()).collect()
}

/// Two names the platform treats as one would silently drop one value.
pub fn find_case_collision_problem(
    names: &[impl AsRef<str>],
    platform: Platform,
) -> Option<String> {
    let mut groups: Vec<Vec<&str>> = Vec::new();
    let mut positions: HashMap<String, usize> = HashMap::new();
    for name in names.iter().map(AsRef::as_ref) {
        let position = *positions
            .entry(platform.name_key(name))
            .or_insert(groups.len());
        if position == groups.len() {
            groups.push(Vec::new());
        }
        groups[position].push(name);
    }
    let listed = groups
        .iter()
        .filter(|group| platform == Platform::Windows && group.len() > 1)
        .map(|group| group.join(", "))
        .collect::<Vec<_>>()
        .join("; ");
    (!listed.is_empty()).then(|| {
        format!(
            "Map file declares variables that differ only by case ({listed}); \
             Windows treats them as the same variable."
        )
    })
}
