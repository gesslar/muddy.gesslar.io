---
name: update-changelog
description: Bring the docs up to date with a muddy release, by writing its Changelog entry and updating the pages the release affects. Use when muddy has a new release, when the Changelog page is missing a version, or when asked for a changelog, release notes, what's new in muddy, or to update the docs for a release.
---

# Update the docs for a muddy release

The Changelog page (`/changelog/`) tells people who use muddy what changed in
each release. It is one file, `src/content/docs/changelog.md`, with a
`## <version>` heading for every release, newest first. A release that changes
what muddy does also changes what other pages should say, so the same pass
updates those.

## Steps

1. Run the script. It finds the releases that have no heading in the Changelog
   yet and prints each one's date, commits, changed source files, README
   changes, and pull request descriptions. It needs `gh` and `jq`. To redo an
   existing entry, name its tag.

   ```sh
   .claude/skills/update-changelog/gather.sh
   .claude/skills/update-changelog/gather.sh v3.5.0
   ```

   If it says every release has an entry, there's nothing to write.

2. Read all of it for a release before writing. Titles are often vague
   ("aroo", "fixing findings"), and the description says what really changed.
   If neither does, look at the difference between the two tags in muddy's
   code, and at the names of the tests the release added, which say in plain
   words what now works. muddy is usually cloned at `/projects/git/muddy`;
   read it without changing branches there.

   ```sh
   git -C /projects/git/muddy diff v3.3.0 v3.4.0 -- src
   git -C /projects/git/muddy diff v3.3.0 v3.4.0 -- test | rg '^\+\s*(it|describe)\('
   ```

3. Read two or three recent entries for the voice, then add the new one at the
   top of `changelog.md`, under the opening paragraph:

   ```md
   ## 3.1.0

   _June 25, 2026_

   `muddy version` can keep a `package.json` in step with your `mfile`.

   - `--package` also writes the new version into a `package.json` in the same
     directory, leaving the rest of that file as you wrote it.
   ```

   The heading is the version with no `v`, which is how the script knows the
   release is done. The date is the one the script prints, written out. The
   bullets are optional.

4. Update the pages the release affects. See "Which pages to update" below.

5. Run `npm run build`, then look at the built pages.

## What to write in the Changelog

- **What a reader would notice.** Say what they can do now, or what stopped
  going wrong, in everyday words. The reader uses Mudlet and can run a terminal
  command, and may not know Node tooling. Leave class names, libraries, tests,
  CI, and pull request numbers to GitHub's releases page, which the page links
  to.
- **The opening sentence carries the release.** It names the biggest change.
  Many releases need nothing more.
- **Up to seven bullets, biggest first.** Gather small fixes into one bullet.
- **Link to the page that explains it**, such as
  `[Watch Mode](/guides/watch-mode/)`, when there is one.
- **A release with nothing to notice still gets an entry**, with one line that
  says plainly what it was for, such as dependency updates.
- **Only what that release contained, and only what can be shown.** Describe it
  as it was then, even if a later release changed it. Leave out anything the
  commits, descriptions, and code don't support.
- **Only releases.** muddy's `main`, its branches, and even its newest tag can
  be ahead of the latest release. The script lists releases, so work from what
  it prints.
- Canadian spelling and Oxford commas, like the rest of the site. Use `<kbd>`
  for keys, and backticks for commands, options, settings, and file names.

## Which pages to update

Change a page only where the release makes it wrong or leaves something out.
The README changes the script prints are often the best starting text, since
muddy's README documents each feature as it lands. Write them in the site's
voice.

A page says what muddy does now. When a release changes something, rewrite the
page so it describes muddy as it is, the way it would read if muddy had always
worked that way. Which version brought a feature in, and what older versions
did, is history, and its one home is the Changelog entry. A reader on the
Timers page learns how to write a timer; a reader who wants to know what
changed in 3.6.0 opens the Changelog.

| The release changed | Update |
| --- | --- |
| A command, argument, or option | `reference/cli.md`, always, and the guide for that feature |
| Settings in an item's JSON | `format/aliases.md`, `keys.md`, `scripts.md`, `timers.md`, or `triggers.md`. Settings every item has, and folders, are in `format/layout.md` |
| Settings in the `mfile` | `format/mfile.md` |
| What a build writes, or tokens | `format/layout.md` |
| How muddy and muddler differ | `format/muddler.md` |
| Watch mode, unpack, `version`, `--add`, ignore patterns | The matching page in `guides/` |
| `--generate` | `start/quick-start.md` |
| Signing, `verify`, or `signer` | The pages in `signing/` |
| The Muddy mpackage or the helper script | `guides/hot-reload.md` |
| The Node.js version muddy needs, or how to install it | `start/installation.md` |
| The license, or a dependency added or dropped | The table in `credits.md` |

A feature that only muddy has also goes in the "What muddy adds" tables in
`introduction.md` and `format/muddler.md`.

A feature with no page gets a new one. Add the file under `src/content/docs/`,
add its line to the `sidebar` in `astro.config.mjs` with a small edit, and add
it to the structure list in `README.md`.
