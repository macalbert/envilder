#![allow(dead_code)]

use std::collections::HashMap;

use envilder_cli::apps::cli::run::{Host, Streams, run};
use envilder_cli::apps::cli::style::Terminal;
use envilder_cli::domain::ports::map_file_reader::MapFileReader;

#[derive(Default)]
pub struct InMemoryMapFiles(pub HashMap<String, String>);

impl MapFileReader for InMemoryMapFiles {
    fn read(&self, path: &str) -> Option<String> {
        self.0.get(path).cloned()
    }

    fn exists(&self, path: &str) -> bool {
        self.0.contains_key(path)
    }
}

#[derive(Default)]
pub struct CliRun {
    pub terminal: Terminal,
    pub environment: HashMap<&'static str, &'static str>,
    pub map_files: InMemoryMapFiles,
}

pub struct Outcome {
    pub exit_code: u8,
    pub stdout: String,
    pub stderr: String,
}

impl CliRun {
    pub fn with_map_file(content: &str) -> Self {
        let mut cli = Self::default();
        cli.map_files
            .0
            .insert("envilder.json".to_owned(), content.to_owned());
        cli
    }

    pub fn run(&self, arguments: &[&str]) -> Outcome {
        let arguments: Vec<String> = arguments.iter().map(|it| (*it).to_owned()).collect();
        let environment = |name: &str| self.environment.get(name).map(|it| (*it).to_owned());
        let host = Host {
            arguments: &arguments,
            terminal: self.terminal,
            environment: &environment,
            map_files: &self.map_files,
        };
        let (mut stdout, mut stderr) = (Vec::new(), Vec::new());
        let exit_code = run(
            &host,
            Streams {
                out: &mut stdout,
                err: &mut stderr,
            },
        );
        Outcome {
            exit_code,
            stdout: String::from_utf8(stdout).expect("stdout is UTF-8"),
            stderr: String::from_utf8(stderr).expect("stderr is UTF-8"),
        }
    }
}
