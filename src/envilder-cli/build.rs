use std::fs;
use std::path::Path;

fn main() {
    let package = Path::new(env!("CARGO_MANIFEST_DIR")).join("../../package.json");
    println!("cargo::rerun-if-changed={}", package.display());
    let content = fs::read_to_string(&package).expect("package.json is readable");
    let document: serde_json::Value =
        serde_json::from_str(&content).expect("package.json is valid JSON");
    let version = document["version"]
        .as_str()
        .expect("package.json declares a version");
    println!("cargo::rustc-env=ENVILDER_VERSION={version}");
}
