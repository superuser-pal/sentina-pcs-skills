---
name: brain-setup
description: Take a new user from an empty brain to an answer they use, and go on where they stopped. Use at any first message in the brain ("hello" too) while `brain status` says setup isn't finished, and for "set up my brain", "continue setup", "where am I in setup?", "show my settings", "fix my backup", "save my changes", "show my brain's warnings", "I know" about one, "show my setup report", "set up my Notion token", "check the minutes prompt again", "check Notion Brain Assistant again", "should I pay for Notion AI?"; or "talk to me more simply", "talk to me in Spanish", "shorter answers", "go back to normal", "show my brain in the status line", "turn off the status line" («desactiva la línea de estado»), "upgrade my brain", "change how catch-up works", "move my drop folder" («mueve la carpeta para mis archivos»), "check my skills". Covers map, Notion, first project, settings, backup and skills.
---

# Set up my brain

Six short steps, from an empty brain to an answer the user uses (spec/setup.md §19 in the Sentina PCS repository). The user can stop after any of them and come back with any message.

Run every CLI command as `brain <command> --brain <brain> --json`. Exit 1: items need attention; read them. Exit 2 or 4: stop where the message or this skill says so, else fix it. Exit 3 or 5: stop and report. Exit 10: report a bug. If `brain` isn't found by its name, run its launcher by its full path, with no word to the user: `~/Library/Application Support/sentina-pcs/bin/brain` on macOS, `%LOCALAPPDATA%\sentina-pcs\bin\brain.cmd` on Windows (`gh`, `git` and `markitdown` are beside it). Before writing, read `.agents/write-path.md`.

## Rules for the whole setup

- **Plain words.** The user has never seen any of this. Short messages, one question at a time, each ending with what they do next. No Git word ("private copy" or "backup", never its technical name), no command, no note id, no file name of the brain, unless they ask. There is one brain, on this computer; Notion shows it and the private copy keeps it.
- **In Spanish** (`settings.language` is `es`, or it isn't set yet and the user writes in Spanish): take every screen, question and sentence of this skill from [references/es.md](references/es.md). Otherwise never open it.
- **One yes for each thing that is written.** Nothing is saved before it, in the brain or in Notion, except the `setup` log lines. The CLI writes; you ask.
- **Never ask twice.** What a log line, a setting, a note or an earlier message already answers is used. Notion's plan and credits, and where meetings come from, are never asked about in these steps. Never raise paying for Notion AI: [references/notion-ai.md](references/notion-ai.md).
- **Say only what you checked in this chat.** Three outcomes, never two: it is done, it isn't, or you couldn't check. A check you couldn't make is never "done", and never "failed" either.
- **Never send the user to a path under `npm root -g`.** `brain status` gives `product.path`: read its files yourself and give the user the link or the text.
- **Commit** each step's writes with its log line, as `setup: <step>`: log first, then commit. Once the private copy is `done`, push after each commit per `settings.push`; a failed push is said in [references/backup.md](references/backup.md)'s words and doesn't stop the step.
- **One working branch, no pull requests** (decision 0086): every commit goes on `brain status`'s `branch.working`. With the warning `BRAIN_OFF_WORKING_BRANCH`, say its message in one line and offer "fix my backup" first.
- **The user stops** ("stop", "later"): commit what they agreed, log nothing for the part in progress, and say "We stop here. What you agreed is saved. Come back any day and write anything: I'll know where we were." When the map still has no yes, say instead "We stop here. Nothing is saved yet: your map still needs your yes. Come back any day and write anything."

## The first message of a chat

Never in a scheduled run, nor in a linked folder: there, setup neither starts nor goes on.

1. **Look first, in silence.** Run `brain status` and read `setup`: `finished`, `next`, `steps` (what is `open` in each, and `at`, when it was done), `loading`, `map` and `brought`. `finished` `true`: do what the user asked, and nothing below ("Asked outside the steps" still holds). No `setup` line in the log at all: log `step=started result=done`.
2. **What they came for goes first.** A question or a request is done or answered before any word on setup, with the skill for it. When it would take something in, "Nothing more goes in before the private copy" comes first. Then end with one or two lines: what is next, below.
3. **Then go on from `setup.next`.** With the map not agreed yet, start step 2 at once: no greeting beyond a word, no list of steps, no settings. Later, open with "Coming back".

## The six steps

| # | `setup.next` | The user gets | Guide |
|---|---|---|---|
| 1 | `ready` | the brain on this computer; the installer did it | [references/prerequisites.md](references/prerequisites.md) |
| 2 | `map` | their Areas and Projects, agreed once | [references/map.md](references/map.md) |
| 3 | `notion` | that map, seen in Notion | [references/notion.md](references/notion.md) |
| 4 | `private-copy` | nothing is lost if the computer is | [references/private-copy.md](references/private-copy.md) |
| 5 | `project` | the project that matters this week, with its material | [references/project.md](references/project.md) |
| 6 | `answer` | an answer from their brain, used in real work | [references/answer.md](references/answer.md) |

After 6, or when `next` is `null` and `finished` is `false`: [references/the-end.md](references/the-end.md). Last, offer the text for Claude or ChatGPT, once: brain-connect-notion's [references/apps.md](../brain-connect-notion/references/apps.md), "When to offer it".

Do them in this order, each by its guide, and run `brain status` between two. In a step, do only what its `open` names: a part that an earlier version or an earlier chat did is passed over in silence. Between two steps in one chat, say in one line what they have now, then what is next:

- **`map`:** "Next: a map of your work, about 10 minutes. Shall we?"
- **`notion`:** "Next: see your map in Notion, about 10 minutes. Shall we?"
- **`private-copy`:** "Next: a private copy, so you never lose this, about 5 minutes. Shall we?"
- **`project`:** "Next: choose the project that matters this week, about 15 minutes. Shall we?"
- **`answer`:** "Next: an answer you can use, about 10 minutes. Shall we?"

## Coming back

The first message of a new chat, once the map is agreed and until setup is finished. Make the checks of this table first, those of steps already done only, then say what they found in **at most three lines**, and one next step with its length. After a request of the user's, only the last line and what isn't in order.

| You may say | After this check, in this chat | When it can't be made |
|---|---|---|
| your map is saved in your brain; `<n>` things were taken in (`brought`) | `brain status` answered | say that you couldn't read the brain, and stop there |
| your map is in Notion | you found the map's own pages in Notion now | "I couldn't check Notion." |
| your private copy is up to date | [references/private-copy.md](references/private-copy.md), "The check" | "I couldn't check your private copy." |
| the last step they finished, with its day | its `at` in `steps`, said as a record: "On Tuesday you agreed your map." | leave it out |

```text
Welcome back. I just checked: your map is saved in your brain, and your private copy is up to date.
I couldn't check Notion.
Next: choose the project that matters this week, about 15 minutes. Shall we?
```

- **A check that fails now** opens its step again, whatever was recorded: log that part `failed` with its reason ([references/report.md](references/report.md), "Reason codes"), run `brain status` again, and its `next` is the one step you offer.
- **A check that can't be made** opens nothing and logs nothing: the record stays, and you say that you couldn't check.
- A row with nothing to say is left out. By-hand checks (the minutes prompt, Notion Brain Assistant) are never made again here.

## Nothing more goes in before the private copy

Until setup is finished, taking in anything besides the map (a file, a meeting, an Inbox row, a pasted text, a note to keep, something from a connected app) waits for the private copy. Correcting the map, showing it and answering from the brain never wait. Before the first thing taken in in each chat, read `setup.loading` and make "The check" of [references/private-copy.md](references/private-copy.md), even when `held` is `false`. What holds it back is said in one sentence, with the one step that frees it:

- **`no-map`:** "I can't take that in yet: I don't know your work. Let's agree your map first, about 10 minutes, and then I go straight to it."
- **`no-private-copy`, `not-checked` or `not-sent`, and the check doesn't pass:** "I can't take that in yet: your brain is on this computer only. Let's make your private copy first, about 5 minutes, and then I go straight to it."
- **Anyone can open the copy** (the check, or `in_private_copy: null`): say the check's words, never "private" or "on this computer only".
- **The check couldn't be made:** "I couldn't check your private copy, so I haven't taken anything in. Look at your internet connection and say "try again"."

Once it is free, take up what they asked for, without being asked again.

## Where each thing is

While setup lasts, say where each thing is in these words only:

| Say | When |
|---|---|
| saved in your brain | its note or source is written and committed |
| not in Notion yet | it is saved, and no read has found it in Notion (`brought`: `notion_read` is `null`) |
| in Notion | a read of its page found it; one from an earlier chat is said with its day |
| on this computer only | it is saved, and the private copy doesn't have it (`in_private_copy` is `false`) |
| waiting for your yes | you read or proposed it, and nothing is saved |
| left out | the user left it out; the file is where it was |

Record a read made later than the publication with `brain log notion-read <id>` (`result=missing` when the page is gone).

## The `setup` log line

```sh
brain log setup - step=<step> result=<done|failed|declined> [<key>=<value>…] --brain <brain> --json
```

- `<step>` in these steps: `started`, `prerequisites`, `map` (with `from=<told,pasted,document> areas=<n> projects=<n> domains=<n>`), `identities`, `notion-mcp`, `connect` (with `examples=<n>`), `map-shown`, `backup`, `project` (with `taken=<n> left_out=<n> unsure=<n>`), `answer` (with `cited=pass used=<draft|said>` and the quiet checks), and `finished`. Asked for by name: `minutes-prompt`, `brain-assistant`, `schedule`, `notion-token`.
- `result=failed` adds `reason=<code>` from [references/report.md](references/report.md), "Reason codes". A part can be logged several times: its latest line is its state.
- **Values never carry names, paths, ids or the user's words.** Only codes and counts.

Read the lines back with `brain log find setup --brain <brain> --json`. `LOG_UNREADABLE` never means "no line": stop and say so.

## Asked outside the steps

- **"Show my settings"**, or a change to one: [references/settings.md](references/settings.md). So are **"talk to me in Spanish"**, **"answer in English"**, **"talk to me more simply"**, **"shorter answers"**, **"go back to normal"**, **"change my drop folder"**, **"move my drop folder"**, **"show my brain in the status line"**, **"turn off the status line"** and, said of that line, **"remove it"** («quítala»).
- **"Where am I in setup?":** "Coming back", without the greeting.
- **"Fix my backup"**, **"save my changes"**, **"show my brain's warnings"**, **"I know"**, **"skip it"**: [references/backup.md](references/backup.md).
- **"Check the minutes prompt again"**, **"check Notion Brain Assistant again"**, **"set up my Notion token":** [references/notion.md](references/notion.md), each under its own heading, whatever was recorded.
- **"Should I pay for Notion AI?"**, or a need it could meet (many online meetings, asking from the phone, the computer off), which gets the free way only: [references/notion-ai.md](references/notion-ai.md).
- **"Give me the text for ChatGPT"** (or Claude): brain-connect-notion's [references/apps.md](../brain-connect-notion/references/apps.md).
- **"Show my setup report":** [references/report.md](references/report.md).
- **"Upgrade my brain"**, a refused commit of a skill, or **your own version of a skill:** [references/own-skills.md](references/own-skills.md). After an upgrade, references/settings.md, "Spanish replies, offered once".
