---
title: Command Line
description: Every muddy command, argument, and option.
---

Every command here starts with `muddy`. If you haven't installed it globally,
use `npx @gesslar/muddy` in its place. See
[Installation](/start/installation/).

Add `--help` to any command to see this information in your terminal.

## muddy

```text
muddy [options] [directory]
```

Builds the project in `directory` into `build/<package>.mpackage`. The
directory must contain an `mfile` file and a `src/` directory. Leave
`directory` out to build the folder you're in.

| Option | What it does |
| ------ | ------------ |
| `-g`, `--generate` | Generate a new muddy project skeleton. See [Quick Start](/start/quick-start/). |
| `-w`, `--watch` | Enable [watch mode](/guides/watch-mode/). |
| `-n`, `--nerd` | Nerd mode. When something goes wrong, also show the stack trace and what caused the error. |
| `-m`, `--mfile <path>` | Use this mfile in place of the project's `mfile`. The path is relative to the project. |
| `--sign <key>` | [Sign the package](/signing/sign/) with this SSH key file: a private key, or a public key whose private half is in ssh-agent. |
| `--public-key-url <url>` | With `--sign`: record this `https://` address in the package as where your public key is published. |
| `-a`, `--add <type>` | [Add a new module](/guides/add-modules/) of the given type (`alias`, `button`, `key`, `script`, `timer`, `trigger`). |
| `--name <name>` | Name for the new module (used with `--add`). |
| `-h`, `--help` | Display help. |

## muddy version

```text
muddy version <kind> [directory]
muddy version current [directory]
muddy version set <semver> [directory]
```

Increments, prints, or sets the semantic version in the `mfile`. See
[Version Management](/guides/version-management/).

| Argument | What it is |
| -------- | ---------- |
| `kind` | `major`, `minor`, or `patch`. |
| `semver` | An explicit `x.y.z` value. |
| `directory` | The project directory (defaults to the current one). |

| Option | What it does |
| ------ | ------------ |
| `--package` | Also sync the version to a sibling `package.json`. |
| `--no-warn` | Suppress the warning when `--package` finds nothing to sync. |

## muddy unpack

```text
muddy unpack [options] <mpackage> [directory]
```

Unpacks an `.mpackage` into a muddy project directory. See
[Unpack an mpackage](/guides/unpack/).

| Argument | What it is |
| -------- | ---------- |
| `mpackage` | Path to the `.mpackage` file. |
| `directory` | Target project directory (defaults to the package file name). |

| Option | What it does |
| ------ | ------------ |
| `--no-helper` | Do not emit a `<Package>.MuddyHelper.lua` watcher script. |
| `--readme` | Write the package description to `README.md` instead of `mfile`. |

## muddy verify

```text
muddy verify [options] <mpackage>
```

Checks a signed `.mpackage`: its signature, its contents, and who signed it.
See [Verify a Package](/signing/verify/).

| Option | What it does |
| ------ | ------------ |
| `--fingerprint <fingerprint>` | The publisher's SSH key fingerprint (`SHA256:...`), from a source you trust. |
| `--public-key-url <url>` | The `https://` address the publisher lists their public keys at, from a source you trust. |

## muddy signer

```text
muddy signer [options] <mpackage>
```

Reports who signed a `.mpackage`: its key, and whether that key is published
where the package says. See [See Who Signed a Package](/signing/signer/).

| Option | What it does |
| ------ | ------------ |
| `--json` | Print the report as JSON. |
