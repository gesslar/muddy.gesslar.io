---
title: Hot Reload in Mudlet
description: Install the Muddy mpackage and Mudlet reinstalls your package every time it rebuilds.
---

## Muddy the mpackage

You can also hot-reload your packages in Mudlet by installing the Muddy
mpackage. Edit your source, rebuild it, or let it rebuild automatically in
[watch mode](/guides/watch-mode/), and Muddy will see it, uninstall your
current package, and then reinstall it for you. Neat, huh?

To install, simply run:

```lua
lua installPackage("https://github.com/gesslar/Muddy/releases/latest/download/Muddy.mpackage")
```

Once installed in Mudlet, open the package manager (Alt-O) and check out the
documentation to see how to use it!

## The helper script

A project made with [`--generate`](/start/quick-start/) or
[`unpack`](/guides/unpack/) comes with a `<Package>.MuddyHelper.lua` beside its
`mfile`, pre-wired to that project's directory. Plunk it into Mudlet, below the
Muddy package in the Scripts tree, and you're hot-reloading.
