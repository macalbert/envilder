#![allow(non_snake_case)]

use std::time::Instant;

use envilder_core::domain::env_file::{EnvFileEntry, parse_env_file_entries};
use envilder_core::domain::env_file_update::{EnvFileUpdateProblem, update_env_file};

fn units(text: &str) -> Vec<u16> {
    text.encode_utf16().collect()
}

fn variables(pairs: &[(&str, &str)]) -> Vec<EnvFileEntry> {
    pairs
        .iter()
        .map(|(key, value)| EnvFileEntry {
            key: (*key).to_owned(),
            value: units(value),
        })
        .collect()
}

fn update(existing: Option<&str>, pairs: &[(&str, &str)]) -> Result<String, EnvFileUpdateProblem> {
    let existing = existing.map(units);
    update_env_file(existing.as_deref(), &variables(pairs))
        .map(|content| String::from_utf16_lossy(&content))
}

fn assert_updates(existing: &str, pairs: &[(&str, &str)], expected: &str) {
    assert_eq!(
        update(Some(existing), pairs),
        Ok(expected.to_owned()),
        "existing: {existing:?}"
    );
}

fn loaded(content: &str) -> Vec<(String, String)> {
    let mut pairs: Vec<(String, String)> = Vec::new();
    for entry in parse_env_file_entries(&units(content)) {
        pairs.retain(|(key, _)| *key != entry.key);
        pairs.push((entry.key, String::from_utf16_lossy(&entry.value)));
    }
    pairs.sort();
    pairs
}

#[test]
fn Should_EndWithALineBreak_When_TheFileIsNewOrEmpty() {
    // Arrange
    let pairs = [("FIRST", "a"), ("SECOND", "b")];

    // Act
    let actual = [update(None, &pairs), update(Some(""), &pairs)];

    // Assert
    let expected = Ok("FIRST=a\nSECOND=b\n".to_owned());
    assert_eq!(actual, [expected.clone(), expected]);
}

#[test]
fn Should_CreateNothing_When_ThereIsNoVariableAndNoFile() {
    // Arrange
    let existing = None;

    // Act
    let actual = update(existing, &[]);

    // Assert
    assert_eq!(actual, Ok(String::new()));
}

#[test]
fn Should_KeepTheShapeOfTheFile_When_AssignmentsAreUpdated() {
    // Arrange
    let pairs = [("TOKEN", "new")];
    let cases = [
        ("KEEP=ok\nTOKEN=old", "KEEP=ok\nTOKEN=new"),
        ("# note\n\nTOKEN=old\r\n", "# note\n\nTOKEN=new\r\n"),
        ("export TOKEN = old", "export TOKEN = new"),
        ("TOKEN: old\nKEEP=ok\n", "TOKEN: new\nKEEP=ok\n"),
        (
            "TOKEN:\r\n  old\r\nKEEP=ok\r\n",
            "TOKEN:\r\n  new\r\nKEEP=ok\r\n",
        ),
        ("TOKEN=\n\"old\"\nKEEP=ok\n", "TOKEN=\"new\"\nKEEP=ok\n"),
        ("TOKEN=old \t # note\nZ=1\n", "TOKEN=new \t # note\nZ=1\n"),
        ("TOKEN=\"old\"   \nKEEP=ok", "TOKEN=\"new\"   \nKEEP=ok"),
        ("TOKEN='old\nstale' # keep\nA=1", "TOKEN='new' # keep\nA=1"),
        ("TOKEN=`old \\` x\nstale`\nA=1", "TOKEN=`new`\nA=1"),
        ("TOKEN=\"old\nstale\\\\\" # keep", "TOKEN=\"new\" # keep"),
        ("TOKEN='unterminated\nA=1", "TOKEN=new\nA=1"),
        (
            "TOKEN='old\nstale'junk\n# n'",
            "TOKEN=new\nstale'junk\n# n'",
        ),
        ("TOKEN=old1\nTOKEN=old2", "TOKEN=new\nTOKEN=new"),
        ("TOKEN=\r\n  loose\r\n", "TOKEN=new\r\n  loose\r\n"),
        ("\u{feff}TOKEN=old\n", "\u{feff}TOKEN=new\n"),
    ];

    // Act & Assert
    for (existing, expected) in cases {
        assert_updates(existing, &pairs, expected);
    }
}

#[test]
fn Should_AppendWithTheStructuralLineBreak_When_AKeyIsNew() {
    // Arrange
    let pairs = [("NEW", "x")];
    let cases = [
        ("A=1\n", "A=1\nNEW=x\n"),
        ("A=1\r\nB=2", "A=1\r\nB=2\r\nNEW=x"),
        ("KEEP='a\r\nb'\n# note", "KEEP='a\r\nb'\n# note\nNEW=x"),
        ("\nKEEP='a\r\nb'", "\nKEEP='a\r\nb'\nNEW=x"),
        ("KEEP='a\r\nb'", "KEEP='a\r\nb'\r\nNEW=x"),
        ("\n", "\nNEW=x\n"),
    ];

    // Act & Assert
    for (existing, expected) in cases {
        assert_updates(existing, &pairs, expected);
    }
}

#[test]
fn Should_LeaveAnAssignmentAlone_When_ItAlreadyHoldsItsValue() {
    // Arrange
    let existing = "KEEP='a\r\nb'\nMULTI=\"one\ntwo\"\nLITERAL=first\\nsecond\n";
    let pairs = [
        ("KEEP", "a\nb"),
        ("MULTI", "one\ntwo"),
        ("LITERAL", "first\\nsecond"),
    ];

    // Act
    let actual = update(Some(existing), &pairs);

    // Assert
    assert_eq!(actual, Ok(existing.to_owned()));
}

#[test]
fn Should_PickTheDelimiterThatRoundTrips_When_AValueNeedsOne() {
    // Arrange
    let cases = [
        ("A=\"old\"", "has\"quote", "A=has\"quote"),
        ("A='old'", "new", "A='new'"),
        ("A=old", "sec#ret", "A='sec#ret'"),
        ("A=old", " padded ", "A=' padded '"),
        ("A=old", "one\ntwo", "A=\"one\\ntwo\""),
        ("A=old", "one\r\ntwo", "A=\"one\\r\\ntwo\""),
        (
            "A=old",
            "she said \"hi\" and 'bye' ",
            "A=`she said \"hi\" and 'bye' `",
        ),
        ("A='old'", "data \\' more", "A='data \\' more'"),
    ];

    // Act & Assert
    for (existing, value, expected) in cases {
        assert_updates(existing, &[("A", value)], expected);
    }
}

#[test]
fn Should_NameTheKeyOnly_When_AValueCannotBeRepresented() {
    // Arrange
    let secret = "has ' and \" and ` fake\nacross lines";

    // Act
    let actual = update(Some("A=1\n"), &[("B", secret)]);

    // Assert
    assert_eq!(
        actual.map_err(|problem| problem.message()),
        Err(
            "Cannot represent the value for \"B\" in a dotenv-compatible format without data loss"
                .to_owned()
        )
    );
}

#[test]
fn Should_NameEveryAffectedKey_When_TheResultWouldAlterTheFile() {
    // Arrange
    let problem = EnvFileUpdateProblem::ValuesLost(vec!["A".to_owned(), "B".to_owned()]);

    // Act
    let actual = problem.message();

    // Assert
    assert_eq!(
        actual,
        "Cannot write the environment file without losing or altering \"A\", \"B\"; \
         nothing was written"
    );
}

#[test]
fn Should_SayNothingWasWritten_When_AnAssignmentCannotBeLocated() {
    // Arrange
    let problem = EnvFileUpdateProblem::StaleAssignments(vec!["A".to_owned()]);

    // Act
    let actual = problem.message();

    // Assert
    assert_eq!(
        actual,
        "Cannot locate every existing assignment for \"A\"; \
         the previous value would stay in the file, so nothing was written"
    );
}

#[test]
fn Should_AnswerQuickly_When_TheFileHoldsLongWhitespaceRuns() {
    // Arrange
    let cases = [
        format!("# a{}# b\nA=old\n", "\n".repeat(200_000)),
        format!("# a{}# b\r\nA=old\r\n", "\r\n".repeat(100_000)),
        format!("A=old{}x\nB=kept\n", " ".repeat(200_000)),
        format!("A:{}old\n", "\r".repeat(200_000)),
        format!("A={}'open\n", " \u{2028}".repeat(100_000)),
    ];
    let started_at = Instant::now();

    // Act
    let actual = cases.map(|existing| update(Some(&existing), &[("A", "new")]).is_ok());

    // Assert
    // The last two cannot be rewritten without altering what dotenv reads.
    let is_quick = started_at.elapsed().as_secs() < 3;
    assert_eq!((actual, is_quick), ([true, true, true, false, false], true));
}

/// SplitMix64: seeded, so a failing run can be replayed.
struct Random(u64);

impl Random {
    fn below(&mut self, limit: usize) -> usize {
        self.0 = self.0.wrapping_add(0x9e37_79b9_7f4a_7c15);
        let mut mixed = self.0;
        mixed = (mixed ^ (mixed >> 30)).wrapping_mul(0xbf58_476d_1ce4_e5b9);
        mixed = (mixed ^ (mixed >> 27)).wrapping_mul(0x94d0_49bb_1331_11eb);
        ((mixed ^ (mixed >> 31)) % limit as u64) as usize
    }

    fn pick<'a>(&mut self, items: &[&'a str]) -> &'a str {
        items[self.below(items.len())]
    }
}

const UNMANAGED_CHUNKS: [&str; 10] = [
    "# comment with A=1 and 'quotes'",
    "",
    "   ",
    "OTHER=plain",
    "export OTHER_2=\"two words\" # why",
    "OTHER_3='first\nA=not an assignment\nlast'",
    "A_LONGER=prefix of nothing",
    "OTHER_4: colon",
    "OTHER_5=$HOME\\path \u{2028}",
    "not an assignment at all",
];
const OLD_VALUES: [&str; 6] = ["old", "\"old\"", "'old\nstale'", "`old`", "", "\"o\\nld\""];
const NEW_VALUES: [&str; 10] = [
    "new",
    "",
    "two words",
    "with#hash",
    "  padded  ",
    "multi\nline",
    "quote\"and'quote",
    "back\\slash\\n",
    "$dollar \u{00e9}\u{1F600}",
    "`tick`",
];
const MANAGED_KEYS: [&str; 4] = ["A", "B", "Database/Password", "DB.URL"];

struct Sample {
    existing: String,
    /// Text that must appear in the result in this order, byte for byte.
    untouched: Vec<String>,
    pairs: Vec<(&'static str, &'static str)>,
}

fn sample(random: &mut Random) -> Sample {
    let newline = random.pick(&["\n", "\r\n"]);
    let mut existing = String::new();
    let mut untouched = Vec::new();
    for position in 0..random.below(8) {
        if random.below(2) == 0 {
            let chunk = format!("{}{newline}", random.pick(&UNMANAGED_CHUNKS));
            existing.push_str(&chunk);
            untouched.push(chunk);
            continue;
        }
        let prefix = random.pick(&["", "export ", "  "]);
        let key = random.pick(&MANAGED_KEYS);
        let separator = random.pick(&["=", " = ", ": "]);
        let head = format!("{prefix}{key}{separator}");
        let tail = format!(" # m{position}{newline}");
        existing.push_str(&head);
        existing.push_str(random.pick(&OLD_VALUES));
        existing.push_str(&tail);
        untouched.push(head.trim_end().to_owned());
        untouched.push(tail);
    }
    let mut pairs = Vec::new();
    for key in MANAGED_KEYS {
        if random.below(4) > 0 {
            pairs.push((key, random.pick(&NEW_VALUES)));
        }
    }
    Sample {
        existing,
        untouched,
        pairs,
    }
}

fn keeps_in_order(content: &str, fragments: &[String]) -> bool {
    let mut rest = content;
    fragments.iter().all(|fragment| {
        let Some(position) = rest.find(fragment.as_str()) else {
            return false;
        };
        rest = &rest[position + fragment.len()..];
        true
    })
}

#[test]
fn Should_HoldEveryInvariant_When_SeededFilesAreUpdated() {
    // Arrange
    let mut random = Random(20_261_230);
    let mut written = 0;

    // Act & Assert
    for round in 0..2_000 {
        let Sample {
            existing,
            untouched,
            mut pairs,
        } = sample(&mut random);
        // A managed key the run does not receive is unmanaged: hand it back.
        let before = loaded(&existing);
        for &key in &MANAGED_KEYS {
            let is_given = pairs.iter().any(|(given, _)| *given == key);
            if !is_given && before.iter().any(|(found, _)| found == key) {
                pairs.push((key, "kept"));
            }
        }

        let actual = update(Some(&existing), &pairs).expect("representable");

        let mut expected = before;
        expected.retain(|(key, _)| !pairs.iter().any(|(given, _)| given == key));
        expected.extend(
            pairs
                .iter()
                .map(|(key, value)| ((*key).to_owned(), (*value).to_owned())),
        );
        expected.sort();
        let context = format!("round {round}: {existing:?} -> {actual:?}");
        assert_eq!(loaded(&actual), expected, "{context}");
        assert!(keeps_in_order(&actual, &untouched), "{context}");
        assert_eq!(
            update(Some(&actual), &pairs),
            Ok(actual.clone()),
            "{context}"
        );
        written += 1;
    }

    assert_eq!(written, 2_000);
}
