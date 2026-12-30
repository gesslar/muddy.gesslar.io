---
title: The mfile
description: Every setting in a muddy project's mfile.
---

The `mfile` sits at the root of your project and describes the package. These
are the details people see in Mudlet's package manager.

It is a plain JSON file, with no file extension.

```json
{
  "package": "MyPackage",
  "version": "1.0.0",
  "author": "gesslar",
  "title": "A short line about the package",
  "icon": "logo.png",
  "outputFile": true,
  "ignore": ["**/drafts/**"]
}
```

## Settings

| Setting | What it does |
| ------- | ------------ |
| `package` | The package's name. Leave it out and muddy uses the name of the project folder. |
| `version` | The package's version, such as `1.0.0`. Leave it out to build without one. |
| `author` | Who made it. |
| `title` | A one-line description. |
| `description` | The full description. Leave it out and muddy uses your `README.md`. |
| `icon` | The name of an image in `src/resources/` to use as the package's icon. |
| `outputFile` | `true` to write a `.output` file after each build. |
| `ignore` | A list of patterns for files to leave out. See [Ignore Patterns](/guides/ignore-patterns/). |
| `dependencies` | The other packages this one needs. See [Dependencies](#dependencies). |

Every setting is optional.

## Description and README

Mudlet shows the description in its package manager, and it can be Markdown.
Most projects leave `description` out of the `mfile` and write a `README.md`
at the root of the project. muddy picks that up on its own.

If there is no `description` and no `README.md`, the build warns you and makes
a package with no description.

## The icon

Put the image in `src/resources/` and give its file name:

```json
{
  "icon": "logo.png"
}
```

If the file isn't there, the build warns you and makes a package with no icon.

## The .output file

With `"outputFile": true`, each build writes a small `.output` file at the
root of the project:

```json
{"name":"MyPackage","path":"/build/MyPackage.mpackage"}
```

It tells other tools what was built and where. Keep it out of git. A project
made with `--generate` already ignores it.

## Dependencies

`dependencies` names the other packages yours relies on. Write the names with
commas between them, or as a list:

```json
{
  "dependencies": "MDK, Demonnic Chat"
}
```

```json
{
  "dependencies": ["MDK", "Demonnic Chat"]
}
```

muddy writes the names into the package, where Mudlet reads them. Spaces
around a name are trimmed.

It is a record, not an installer: Mudlet does not fetch these packages for
you. Newer versions of Mudlet use the list to work out which package a window
belongs to. When a library such as MDK draws a window on behalf of your
package, Mudlet counts that window as yours, because your package lists the
library.

If `dependencies` is something else, such as a number or a list of objects,
muddy warns you and builds the package without it.

:::note
muddy 3.5.1 and earlier accepted `dependencies` and left it out of the
package.
:::

## Changing the version

You can edit `version` by hand, or let muddy do it:

```shell
muddy version patch
```

See [Version Management](/guides/version-management/).
