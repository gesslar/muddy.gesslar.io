---
title: Unpack an mpackage
description: Turn a built .mpackage back into an editable muddy project.
---

**muddy** also runs in reverse: hand it a built `.mpackage` and it explodes it
back into an editable muddy project — `src/<type>/` definitions, their `.lua`
files, nested folders, resources, and a reconstructed `mfile`. Muddy, but
backwards. (Yes, a bit like [DeMuddler](https://github.com/Edru2/DeMuddler) —
imitation is the sincerest form, and all that.)

```shell
# Unpack into ./MyPackage (named after the .mpackage)
muddy unpack MyPackage.mpackage

# ...or into a directory you name
muddy unpack MyPackage.mpackage some/where
```

It reconstructs the project the way you'd expect — definitions, scripts,
load-order within each list, folders, resources, and metadata all come back —
including pattern types, key chords, trigger highlights, and event handlers.
Edit and rebuild like any muddy project.

Most folders come back as directories. A folder that sat between items in the
package comes back as a `children` entry in the JSON instead, because that is
the form that keeps its place when you rebuild. [Order](/format/layout/#order)
explains the rule.

Two conveniences come along for the ride:

- **A ready-to-go helper.** By default, unpack drops a
  `<Package>.MuddyHelper.lua` beside your `mfile`, pre-wired to the directory you
  just unpacked into. Plunk it into Mudlet (below the
  [Muddy](/guides/hot-reload/) package in the Scripts tree) and you're
  hot-reloading immediately — no hand-rolled watcher required. Pass
  `--no-helper` to skip it. _If you don't know what I'm talking about, maybe
  it's because you haven't read ahead. But everything will be okay, because
  once you've read [the next page](/guides/hot-reload/), you can reverse
  engineer your brain to complete understanding. This is by design. Are you
  wanting more? There's more._
- **Sensible description handling.** The build folds `mfile.description` (or, if
  it's empty, your `README.md`) into the package, and the two are
  indistinguishable afterwards. By default the description is restored verbatim
  into `mfile`; if it's really docs, pass `--readme` to write it to `README.md`
  instead. By intent, never by guesswork.

:::note
Unpack leaves a package's [signature](/signing/sign/) behind. It describes the
package that was released, and a rebuild is a different package.
:::
