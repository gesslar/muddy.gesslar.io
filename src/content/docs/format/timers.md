---
title: Timers
description: The settings for a timer in timers.json.
---

Timers live in `src/timers/`, in a file named `timers.json`.

```json
[
  {
    "name": "Anti idle",
    "time": "00:15:00.000"
  }
]
```

The code goes in `Anti_idle.lua`, beside the JSON file:

```lua
if not hasFocus() then
  send("look")
end
```

## Settings

| Setting | What it does | Default |
| ------- | ------------ | ------- |
| `name` | The timer's name in Mudlet. Required. | |
| `time` | How often the timer fires, as `hh:mm:ss.mmm`. | `"00:00:00.000"` |
| `hours`, `minutes`, `seconds`, `milliseconds` | The same time, one part at a time. See [Writing the time](#writing-the-time). | `0` each |
| `command` | Text to send to the game when the timer fires. | |
| `script` | Lua code. Leave it out to use the timer's `.lua` file. | |
| `isActive` | Whether the timer is switched on. | `"yes"` |
| `isFolder` | Whether this is a folder. | `"no"` |
| `children` | Timers nested inside this one. | |

Folders, `children`, and Lua files work the same for every kind of item. See
[Project Layout](/format/layout/).

## Writing the time

There are two ways to say how often a timer fires. Pick one for each timer.

### All at once

`time` is hours, minutes, seconds, and milliseconds, always with every part
filled in:

| You want | Write |
| -------- | ----- |
| Every 15 minutes | `"time": "00:15:00.000"` |
| Every 2 seconds | `"time": "00:00:02.000"` |
| Every half second | `"time": "00:00:00.500"` |
| Every hour and a half | `"time": "01:30:00.000"` |

### One part at a time

Give only the parts you need. The rest count as zero.

| You want | Write |
| -------- | ----- |
| Every 15 minutes | `"minutes": 15` |
| Every 2 seconds | `"seconds": 2` |
| Every half second | `"milliseconds": 500` |
| Every hour and a half | `"hours": 1, "minutes": 30` |

Each part is a whole number, written as a number or as a string of digits:
`15` and `"15"` both work.

| Part | Allowed |
| ---- | ------- |
| `hours` | 0 to 23 |
| `minutes` | 0 to 59 |
| `seconds` | 0 to 59 |
| `milliseconds` | 0 to 999 |

A part outside its range, or one that isn't a whole number, fails the build
with a message naming the timer and the part. `"minutes": 90` is an error, so
write an hour and a half as `"hours": 1, "minutes": 30`.

### Things to watch for

- **`time` wins.** If a timer has `time` and also some of the parts, muddy
  uses `time`, leaves the parts out, and warns you.
- **A timer needs a time.** With no `time` and no parts, the timer is built
  with a time of zero. Mudlet shows "No time set" for it and does not run it.
- **`time` stops at `23:59:59.999`.** A longer one, or a part past its limit
  such as `"00:00:75.000"`, fails the build. Mudlet would read it as no time
  at all.

:::note
muddy 3.5.1 and earlier read only `time`. A timer written in parts was built
with a time of zero, and a `time` past its limit built as written.
:::

## Folders of timers

A timer folder groups timers. Mudlet does not fire a folder's own `time`,
`command`, or `script`, so muddy warns you if you set any of them on a folder.
Put them on a timer inside it.
