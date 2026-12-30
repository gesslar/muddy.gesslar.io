---
title: Installation
description: Run muddy with npx, or install it as a dependency.
---

muddy is a command-line tool, published to npm as **`@gesslar/muddy`**.

:::note[Requirements]
You need **Node.js 24 or newer**. Check what you have with `node --version`.
:::

## Immediate Invocation

`npx` downloads muddy and runs it, without installing anything. It's the
quickest way to try it.

```shell
npx @gesslar/muddy --help
```

## Install as a dependency, if you want, you don't have to

If your package's project has a `package.json`, you can add muddy to it as a
dev dependency. Everyone who works on the project then builds with the same
version.

```shell
npm i -D @gesslar/muddy
```

After that, run it from the project with `npx muddy`.

## Install it everywhere

To have a plain `muddy` command in any folder, install it globally:

```shell
npm install -g @gesslar/muddy
```

## A note on the examples

The examples in these docs write `muddy`, like this:

```shell
muddy . --watch
```

If you haven't installed it globally, put `npx @gesslar/muddy` in its place:

```shell
npx @gesslar/muddy . --watch
```

## Next step

Build your first package in the [Quick Start](/start/quick-start/).
