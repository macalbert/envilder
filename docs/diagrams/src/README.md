# Diagram sources

The SVG files in `docs/diagrams` are generated. Edit the sources in this folder
and regenerate them instead of editing the SVG files.

| File | Purpose |
|------|---------|
| `<diagram>.json` | [archify](https://github.com/tt-a1i/archify) spec: boxes, positions and connections |
| `flow-steps.json` | Order in which the connections light up (box diagrams only) |
| `build.mjs` | Exports the light and dark SVG files and adds the looping animation |

## Regenerate

archify is not a project dependency. Clone it once, outside this repository. The
current files were generated with version 3.4.0 (commit `35b2230`).

```bash
git clone https://github.com/tt-a1i/archify.git ../archify
git -C ../archify checkout 35b2230
```

Then run from the repository root, for all diagrams or only the ones you name:

```bash
node docs/diagrams/src/build.mjs ../archify/archify
node docs/diagrams/src/build.mjs ../archify/archify architecture pull-aws
```

When you add or rename a connection in a box diagram, update `flow-steps.json`
too. The script stops with an error if a connection is missing.
