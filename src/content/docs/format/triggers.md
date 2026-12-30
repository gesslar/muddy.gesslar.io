---
title: Triggers
description: The settings for a trigger in triggers.json, and every pattern type.
---

Triggers live in `src/triggers/`, in a file named `triggers.json`.

```json
[
  {
    "name": "Low health",
    "patterns": [
      {"pattern": "^You are bleeding heavily\\.$", "type": "regex"}
    ]
  }
]
```

The code goes in `Low_health.lua`, beside the JSON file:

```lua
cecho("<red>Heal up!\n")
```

## Settings

| Setting | What it does | Default |
| ------- | ------------ | ------- |
| `name` | The trigger's name in Mudlet. Required. | |
| `patterns` | The list of patterns to match. See [Patterns](#patterns). | none |
| `command` | Text to send to the game when the trigger fires. | |
| `script` | Lua code. Leave it out to use the trigger's `.lua` file. | |
| `multiline` | All patterns must match, across several lines. The "AND / Multi-line" box in Mudlet. | `"no"` |
| `multilineDelta` | How many lines the patterns may be spread over. | `0` |
| `matchall` | Match every occurrence on a line, not only the first. The "match all" box in Mudlet. | `"no"` |
| `filter` | Pass only the matched text on to the triggers inside this one. The "only pass matches" box in Mudlet. | `"no"` |
| `fireLength` | How many more lines the trigger stays open for the triggers inside it. | `0` |
| `soundFile` | A sound file to play when the trigger fires. | |
| `highlight` | Colour the matched text. | `"no"` |
| `highlightFG` | The text colour for a highlight, as `#rrggbb`. | |
| `highlightBG` | The background colour for a highlight, as `#rrggbb`. | |
| `isActive` | Whether the trigger is switched on. | `"yes"` |
| `isFolder` | Whether this is a folder. | `"no"` |
| `children` | Triggers nested inside this one. | |

Number settings take a number or a string of digits: `2` and `"2"` both work.

Folders, `children`, and Lua files work the same for every kind of item. See
[Project Layout](/format/layout/).

## Patterns

Each pattern has the text to look for and a type that says how to look for it.

```json
"patterns": [
  {"pattern": "You have recovered balance", "type": "substring"},
  {"pattern": "^(\\w+) enters from the (\\w+)\\.$", "type": "regex"}
]
```

A pattern with no `type` is a `substring`. Every type except `prompt` needs
its `pattern` text, and the build fails without it.

| Type | Matches | What `pattern` holds |
| ---- | ------- | -------------------- |
| `substring` | The text anywhere in a line | The text |
| `regex` | A regular expression | The expression |
| `begin` | The text at the start of a line | The text |
| `exact` | A whole line, exactly | The line |
| `lua` | A Lua function that returns true | The Lua code |
| `spacer` | A gap of lines, in a multi-line trigger | The number of lines, such as `"3"` |
| `color` | Text in a certain colour | See [Colour patterns](#colour-patterns) |
| `prompt` | The game's prompt | Nothing. Leave `pattern` out. |

muddler's spellings also work: `startOfLine` for `begin`, `exactMatch` for
`exact`, and `colour` for `color`.

A type that isn't in this list fails the build. Type names are lower case as
shown: `"Regex"` is not `"regex"`.

### Backslashes

In JSON, a backslash starts an escape, so a pattern needs two of them where
you would type one in Mudlet. `^You have (\d+) coins\.$` is written:

```json
{"pattern": "^You have (\\d+) coins\\.$", "type": "regex"}
```

### Colour patterns

A colour pattern matches text by its colour. Write two ANSI colour numbers
with a comma between them: the text colour, then the background.

```json
{"pattern": "2,0", "type": "color"}
```

That matches green text (`2`) on a black background (`0`). The numbers are
ANSI colour numbers, from 0 to 255.

In place of a number you can write `IGNORE` to match any colour, or `DEFAULT`
for the game's default colour. This one matches bright red text on any
background:

```json
{"pattern": "9,IGNORE", "type": "color"}
```

| You write | Matches |
| --------- | ------- |
| `"2,0"` | Green text on black |
| `"9,IGNORE"` | Bright red text, on any background |
| `"IGNORE,4"` | Any text on a blue background |
| `"DEFAULT,DEFAULT"` | Text in the game's default colours |

muddy turns the pattern into the form Mudlet uses, which looks like
`ANSI_COLORS_F{002}_B{000}`. You can write that form yourself and it works the
same.

A package exported from Mudlet has a third form, such as `FG6BG2`. Its numbers
are not ANSI numbers: Mudlet's export files use an older numbering, where `6`
is green and `2` is black. muddy reads that form too, and
[unpack](/guides/unpack/) turns every form into the short one, so `FG6BG2`
comes back as `"2,0"`.

muddy warns you, and still builds the package, when a colour pattern won't
match anything in Mudlet:

- **It doesn't name two colours.** `"green"`, `"2"`, and `"300,0"` are
  examples. The text goes into the package as you typed it.
- **Both sides are `IGNORE`.** Mudlet needs at least one colour to look for.

:::note
muddy 3.5.1 and earlier did not convert the short form. `"2,0"` went into the
package as typed, and Mudlet reported that the trigger had no colours to
match.
:::

## Highlights

Set `highlight` and the two colours:

```json
[
  {
    "name": "Equilibrium",
    "highlight": "yes",
    "highlightFG": "#00aa7f",
    "highlightBG": "#aa00ff",
    "patterns": [
      {"pattern": "You have regained equilibrium", "type": "substring"}
    ]
  }
]
```

A colour you leave out, or leave empty as `""`, takes Mudlet's own default:
red text (`#ff0000`), on a yellow background (`#ffff00`). In muddy 3.5.1 and
earlier both defaults were black, and an empty colour failed the build.

Colours are `#rrggbb`, or `transparent`. Anything else, such as `"red"` or
`"#f00"`, fails the build.

## Triggers inside triggers

A trigger's `children` only get a chance to fire once the trigger itself has
matched. That is how Mudlet's trigger chains work, and `filter` and
`fireLength` shape what the children see.

```json
[
  {
    "name": "Who list",
    "patterns": [{"pattern": "^Players online:$", "type": "regex"}],
    "fireLength": 20,
    "children": [
      {
        "name": "Who line",
        "patterns": [{"pattern": "^(\\w+) the (\\w+)$", "type": "regex"}]
      }
    ]
  }
]
```

To only group triggers, with no pattern of its own, make a folder: set
`"isFolder": "yes"`, or use a directory.
