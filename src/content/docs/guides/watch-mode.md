---
title: Watch Mode
description: Build once, then rebuild automatically whenever a file in src/ or your mfile changes.
---

Run muddy with `-w` (or `--watch`) to build once and then rebuild
automatically whenever a file in `src/` or your `mfile` changes.

```shell
muddy . --watch
```

Leave it running in a terminal while you edit. Every save gives you a fresh
package in `build/`.

While watch mode is running, a few keys are available:

- **`r`** — force a rebuild immediately, without waiting for a file change.
- **`Ctrl+C`** / **`Ctrl+D`** — quit watch mode and restore the terminal.
  **`q`** is a convenience alias for the same.

Pair it with [hot reload](/guides/hot-reload/) and Mudlet reinstalls your
package after every rebuild.

:::note
Watch mode does not [sign](/signing/sign/). Those builds are for your own
Mudlet.
:::
