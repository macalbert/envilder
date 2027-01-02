use crate::terminal::style::Palette;

const LOGO: [[&str; 8]; 6] = [
    [
        "███████╗",
        "███╗   ██╗",
        "██╗   ██╗",
        "██╗",
        "██╗     ",
        "██████╗ ",
        "███████╗",
        "██████╗ ",
    ],
    [
        "██╔════╝",
        "████╗  ██║",
        "██║   ██║",
        "██║",
        "██║     ",
        "██╔══██╗",
        "██╔════╝",
        "██╔══██╗",
    ],
    [
        "█████╗  ",
        "██╔██╗ ██║",
        "██║   ██║",
        "██║",
        "██║     ",
        "██║  ██║",
        "█████╗  ",
        "██████╔╝",
    ],
    [
        "██╔══╝  ",
        "██║╚██╗██║",
        "╚██╗ ██╔╝",
        "██║",
        "██║     ",
        "██║  ██║",
        "██╔══╝  ",
        "██╔══██╗",
    ],
    [
        "███████╗",
        "██║ ╚████║",
        " ╚████╔╝ ",
        "██║",
        "███████╗",
        "██████╔╝",
        "███████╗",
        "██║  ██║",
    ],
    [
        "╚══════╝",
        "╚═╝  ╚═══╝",
        "  ╚═══╝  ",
        "╚═╝",
        "╚══════╝",
        "╚═════╝ ",
        "╚══════╝",
        "╚═╝  ╚═╝",
    ],
];

pub fn banner(palette: Palette) -> String {
    let green = |text: &str| palette.green(text);
    let cyan = |text: &str| palette.cyan(text);
    let magenta = |text: &str| palette.magenta(text);
    let yellow = |text: &str| palette.yellow(text);
    let red = |text: &str| palette.red(text);
    let blue = |text: &str| palette.blue(text);
    let bold = |text: &str| palette.bold(text);
    let dim = |text: &str| palette.dim(text);

    let logo = LOGO
        .iter()
        .map(|[e, n, v, i, l, d, e2, r]| {
            format!(
                "  {}{}{}{}{}{}{}{}\n",
                green(e),
                cyan(n),
                magenta(v),
                yellow(i),
                red(l),
                blue(d),
                green(e2),
                cyan(r)
            )
        })
        .collect::<String>();
    let ruler = yellow(&"━".repeat(60));

    [
        format!("\n{logo}"),
        format!(
            "  {}          {}\n\n",
            dim("Your secrets, one command away"),
            dim("aws & azure")
        ),
        format!("  {ruler}\n"),
        format!(
            "  {} {}\n",
            green("WORLD 1-1"),
            dim("\u{2014} SELECT YOUR MISSION")
        ),
        format!("  {ruler}\n\n"),
        format!(
            "  {} {}  {}\n",
            green(">"),
            bold("Generate a .env file"),
            dim("(pull secrets from the cloud)")
        ),
        format!(
            "    {}  {}\n\n",
            cyan("envilder"),
            dim("# uses envilder.json → .env by default")
        ),
        format!(
            "  {} {}  {}\n",
            magenta(">"),
            bold("Sync .env back to cloud"),
            dim("(push secrets up)")
        ),
        format!(
            "    {}  {}\n\n",
            cyan("envilder --push"),
            dim("# uses envilder.json + .env by default")
        ),
        format!(
            "  {} {}  {}\n",
            red(">"),
            bold("Push a single secret"),
            dim("(also records it in envilder.json)")
        ),
        format!(
            "    {}  {}\n",
            cyan("envilder --key=API_KEY --secret-path=/my/path"),
            dim("# asks for the value, hidden")
        ),
        format!(
            "    {}  {}\n\n",
            cyan("envilder --key=API_KEY --value=s3cret --secret-path=/my/path --no-map-update"),
            dim("# push only")
        ),
        format!("  {} {}\n", blue(">"), bold("Use Azure Key Vault")),
        format!(
            "    {}\n\n",
            cyan("envilder --provider=azure --vault-url=https://my-vault.vault.azure.net")
        ),
        format!(
            "  {} {}  {}\n",
            yellow(">"),
            bold("Run a command with secrets"),
            dim("(nothing written to disk)")
        ),
        format!(
            "    {}  {}\n\n",
            cyan("envilder exec -- npm run dev"),
            dim("# see: envilder exec --help")
        ),
        format!(
            "  {} {}  {}\n",
            green(">"),
            bold("Check the map file and its secrets"),
            dim("(no value is read)")
        ),
        format!(
            "    {}  {}\n",
            cyan("envilder validate"),
            dim("# see: envilder validate --help")
        ),
    ]
    .concat()
}
