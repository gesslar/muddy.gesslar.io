---
title: Version Management
description: Bump, print, or set the semantic version in your mfile, and keep a package.json in sync.
---

muddy can bump, print, or set the semantic version in your `mfile` directly,
without the clean-tree-and-commit requirements of `npm version`.

```shell
# Bump
muddy version patch          # 1.2.3 -> 1.2.4
muddy version minor          # 1.2.3 -> 1.3.0
muddy version major          # 1.2.3 -> 2.0.0

# Print the current version (plain stdout — friendly to $(…) capture)
muddy version current

# Set explicitly
muddy version set 4.5.6

# Keep a sibling package.json in sync with the version just written
muddy version patch --package
muddy version set 4.5.6 --package
```

muddy changes only the version number in your `mfile`. The rest of the file
stays exactly as you wrote it: quote style, spacing, key order. No git commit
or tag is created — that's left entirely up to you.

Pass `--package` to also write the new version into a `package.json` in the
same directory, in the same careful way. If there's no
`package.json` (or it has no `version` key), the mfile is still bumped and you
get a warning that nothing was synced; add `--no-warn` to suppress it.
