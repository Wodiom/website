# lavaduct

**lavaduct** is a command-line tool that converts a Google Chrome extension into a **Firefox add-on** and can install it for you. It unpacks the extension, reports what Firefox will refuse, rewrites the manifest for Firefox, prepends a runtime shim for the `chrome.*` APIs Firefox lacks, and packs the result as an `.xpi`. Then it gets the add-on into Firefox one of three ways: signed by Mozilla through addons.mozilla.org (AMO), installed unsigned into a Firefox build that allows it, or loaded temporarily.

```
npm install -g @wodiom/lavaduct
lavaduct <input> [options]
```

- **Package:** [`@wodiom/lavaduct`](https://www.npmjs.com/package/@wodiom/lavaduct) (up to 0.1.6 also published as `@magicelk235/lavaduct`) · **Version:** 0.1.6 · **License:** PolyForm Shield 1.0.0
- **Platform:** macOS, Windows, Linux · **Runtime:** Node.js 22.13+ · no runtime dependencies
- **Repo:** [Wodiom/Lavaduct](https://github.com/Wodiom/Lavaduct)

lavaduct is a standalone command-line tool, and the engine of the [Lavaduct app](https://github.com/Wodiom/Lavaduct-app) for Windows, Linux and macOS, which converts and installs without a terminal. Viaduct for Mac up to 1.5 reached it through `viaduct --browser firefox` (`@magicelk235/viaduct` 2.x); Viaduct is now Safari only. Viaduct's Safari converter, published as aqueduct from 1.18.1 to 1.18.3 and merged back into viaduct in 3.0, documents itself in the [Viaduct-CLI wiki](https://wodiom.com/viaduct-cli/docs/). lavaduct's input handling, manifest parser and analyzer started as copies of the Safari converter's, so the two wikis share some ground.

> This wiki is contributor documentation, checked against the source under `src/` and grounded in the git history. Non-obvious behavior cites the commit that introduced it, and the [Release History](https://wodiom.com/lavaduct-cli/docs/release-history/) maps each version to what shipped. Where the README and the code disagree, the page says so; the code wins.

---

## Quick start

Convert straight from a Chrome Web Store link. This writes `./<Name>_Firefox/` with the `.xpi`, the staged extension and `CONVERSION_REPORT.md`:

```bash
lavaduct "https://chromewebstore.google.com/detail/<name>/<id>"
```

Convert and install, letting lavaduct pick the route (AMO if you have credentials, unsigned if the Firefox allows it, temporary otherwise):

```bash
lavaduct ./my-extension.zip --install
```

Analyze without converting:

```bash
lavaduct ./my-extension.zip --analyze
lavaduct ./my-extension.zip --analyze --json
```

Check Firefox installs, profiles, Node and AMO credentials:

```bash
lavaduct --doctor
```

Full flag reference: **[CLI Reference](https://wodiom.com/lavaduct-cli/docs/cli-reference/)**.

---

## How it works (the short version)

A single orchestrator (`src/convert.ts`) runs the pipeline: **load and stage → analyze → rewrite the manifest → inject the shim and bridges → pack the `.xpi` → sign or not → install**. Blocking errors stop the run unless `--force`.

```mermaid
flowchart LR
  A[Chrome extension] --> B[extract + stage]
  B --> C[analyze]
  C --> D[manifest transform]
  D --> E[shim + bridges]
  E --> F[pack .xpi]
  F --> G{route}
  G -->|amo| H[AMO signs] --> I[install]
  G -->|unsigned| I
  G -->|temporary| J[devtools load]
```

The two hardest problems have their own subsystems: the **[Runtime Shim](https://wodiom.com/lavaduct-cli/docs/runtime-shim/)**, which fills the gaps in Firefox's `chrome.*` (side panel, offscreen documents, `chrome.debugger`, service worker messaging) without clobbering what Firefox already implements, and the **[Manifest Transform](https://wodiom.com/lavaduct-cli/docs/manifest-transform/)**, which removes what Firefox refuses and reshapes what it needs. **[Firefox Quirks](https://wodiom.com/lavaduct-cli/docs/firefox-quirks/)** catalogs the specific Firefox behaviors these work around.

---

## Documentation map

### Understand it
- **[Architecture](https://wodiom.com/lavaduct-cli/docs/architecture/)**: tech stack, source layout, invariants, the build.
- **[Conversion Pipeline](https://wodiom.com/lavaduct-cli/docs/conversion-pipeline/)**: every stage in `convert.ts`, in execution order, and where each mode stops.

### Use it
- **[CLI Reference](https://wodiom.com/lavaduct-cli/docs/cli-reference/)**: every flag, subcommand, default, config key, exit code and recipe.
- **[Install and Profiles](https://wodiom.com/lavaduct-cli/docs/install-and-profiles/)**: finding Firefox on each OS, profiles, the three install routes, native messaging hosts.
- **[AMO Signing](https://wodiom.com/lavaduct-cli/docs/amo-signing/)**: credentials, the signing flow, add-on IDs, the signed-file cache.
- **[Tested Extensions](https://wodiom.com/lavaduct-cli/docs/tested-extensions/)**: which real extensions were converted and what worked.
- **[Limitations and FAQ](https://wodiom.com/lavaduct-cli/docs/limitations-and-faq/)**: what conversion can't fix, and troubleshooting.

### Subsystems
- **[Input Handling](https://wodiom.com/lavaduct-cli/docs/input-handling/)**: download, extraction, CRX parsing, the zip reader and writer, staging, icons.
- **[Manifest Transform](https://wodiom.com/lavaduct-cli/docs/manifest-transform/)**: the manifest rewrite, DNR rules and limits, the compat table.
- **[Analyzer](https://wodiom.com/lavaduct-cli/docs/analyzer/)**: issue detection, severities, the `--analyze --json` output.
- **[Runtime Shim](https://wodiom.com/lavaduct-cli/docs/runtime-shim/)**: what the shim backfills and emulates, and the rules it follows.
- **[OAuth Bridge](https://wodiom.com/lavaduct-cli/docs/oauth-bridge/)**: `chrome.identity`, `externally_connectable`, the page bridge.
- **[Firefox Quirks](https://wodiom.com/lavaduct-cli/docs/firefox-quirks/)**: the catalog of Firefox behaviors lavaduct works around.

### Contribute
- **[Testing and Debugging](https://wodiom.com/lavaduct-cli/docs/testing-and-debugging/)**: the test suite, the Firefox-driven tests, debugging a converted add-on.
- **[Release History](https://wodiom.com/lavaduct-cli/docs/release-history/)**: what each release shipped.

---

## What it can't do (read before filing a bug)

Some things are Firefox or AMO constraints that no converter can fix. Release and Beta Firefox only install add-ons Mozilla has signed, so without AMO credentials an add-on there can only be loaded temporarily, until Firefox quits. See **[Limitations and FAQ](https://wodiom.com/lavaduct-cli/docs/limitations-and-faq/)** for the full list and what to do about each.
