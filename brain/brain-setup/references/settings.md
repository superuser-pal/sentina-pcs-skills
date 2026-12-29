# The settings, when the user asks

Setup never opens this screen: it uses the usual settings and says so in one line ([map.md](map.md)). It opens on "show my settings", at any time, in setup or after it, and changes only what the user names ("keep files in ~/Inbox/brain", "copy: remind me"). Show the line again with its change, apply it on the yes, and say in one line what is different now.

What the user reads calls the remote **the private copy** or **the backup** and uses no Git word ([backup.md](backup.md)).

## The screen

Fill it with what `brain status`, `brain config get settings` and `brain modules` say now. A line that can't be read says so.

**Line 3 needs a look now,** since `brain status` doesn't know who can open the copy: with an `origin`, `gh repo view --json isPrivate` in the brain folder, which changes nothing and logs nothing.

- **`true`:** as below, "up to date" only when `backup.ahead` and `backup.uncommitted` are 0 and `push_failed` is `null`; else "not everything has been sent yet".
- **`false`:** "Your copy on GitHub: anyone can open it right now", with nothing under it, then [private-copy.md](private-copy.md)'s question.
- **You couldn't look:** "Copy on GitHub: I couldn't check that only you can open it", with nothing under it.
- **In these last two, no other line calls it private:** line 8 is "Keeping the copy on GitHub up to date: on" and line 11 "Your copy's connection to GitHub: on". Asked to turn 11 off: "Your brain needs it for now: it keeps your copy on GitHub working."

```text
Your brain's settings. To change one, say it: "keep files in ~/Inbox/brain", "copy: remind me".

1. Your brain: ~/Brain
   The folder on this computer where everything it knows is kept.
2. Name on what it saves: Sam Rivera
   Each thing your brain saves carries this name and an address, yours or a made-up one that gets no mail.
3. Private copy: in your GitHub account, up to date
   A copy that only you can open, so nothing is lost with the computer.
4. Folder for your files: ~/brain-dropbox/
   Put files here and your brain reads them the next time it catches up.
5. Language: English
   I speak to you and write your notes in it, whatever language a document is in.
6. Parts of your Notion in use: Orgs, Documents, Reports, Tasks. Not in use: Domains, Planning
   Say "turn on planning" to use one, or "turn off reports" to stop.
7. Writing in your Notion: I ask first
   Or I write after each time I take something in, without asking.
8. Keeping the private copy up to date: on
   Or I only remind you to do it.
9. What I remember, in your other projects: off
   When on, your agents start with what I remember about each linked project.
10. Reading PDF, Word and slides: on
11. Your private copy's connection to GitHub: on
12. On its own schedule: not set
    Your brain can catch up each day and review your week by itself. Say "schedule my brain".
13. How I talk to you: Standard
    Or Simple (plain words, short answers, the answer first), or Custom, where you choose.
14. What is waiting for you: in my first reply
    Say "show my brain in the status line" to see it under the chat too, or "remove it" to stop it.
```

| # | What it is | Changed with |
|---|---|---|
| 1 | the brain's folder | shown, not changed here |
| 2 | Git's name and email in this brain | `git config user.name "<name>"` and `git config user.email "<email>"` in the brain folder, never `--global`; it counts from the next save on, and nothing saved is rewritten |
| 3 | the backup | shown, after the look above; "No private copy yet" without an `origin`. Another Git host isn't offered |
| 4 | the `Drop folder:` line | "The folder for your files", below. "Not made yet" while there is no line: it comes with the first project |
| 5 | the `Language:` line and `settings.language` | "The language", below |
| 6 | `modules` | `brain modules on` or `off <module>` (brain-connect-notion, "Turning a module on or off") |
| 7 | `settings.publish`, `ask` or `auto` | `brain config set settings.publish '"auto"'` |
| 8 | `settings.push`, `auto` (`on`) or `remind` (`remind me`) | `brain config set settings.push '"remind"'` |
| 9 | `settings.recall`, `opening` (`on`) or `off`, off when absent | `brain config set settings.recall '"opening"'` |
| 10, 11 | `settings.markitdown`, `settings.gh` | not a choice yet: asked to turn one off, "Your brain needs it for now: it keeps quotes from your documents exact." or "Your brain needs it for now: it keeps your private copy working.", and write nothing |
| 12 | `settings.schedule` | brain-catch-up's schedule reference |
| 13 | `settings.style` | "How the brain talks to you", below |
| 14 | `settings.status_line` | "The status line", below |

Commit each change as `settings: <what>`, with `brain.json`, `AGENTS.md` and `.claude/settings.json` when they changed, and push per `settings.push`. No `setup` log line.

## A setting from PowerShell

Windows PowerShell 5.1 takes the inner quotes off a value like `'"es"'` before `brain` sees it, and `brain` then answers `INPUT_INVALID`, "not JSON". In PowerShell, write each inner quote with a backslash before it: `'\"es\"'`, `'{ \"preset\": \"simple\" }'`. In another shell, as these files show it. Whatever the shell, the reply's `value` is the proof that it was saved as meant; on `INPUT_INVALID`, try the other form once before saying anything.

## "Move my drop folder" (decision 0185)

Said by the warning `drop-folder-protected`, or by the schedule's test when it can't read the folder. On a Mac, Documents, Desktop, Downloads, iCloud Drive and other disks need a permission, and in a scheduled run nobody is there to give it. **You never move, copy or delete a file here:** the user drags them.

1. **The new folder** is `brain status`'s `setup.drop_folder.proposed`. When `exists` is true and it holds anything, propose another new name in the home folder. Ask once, with the folder's own place (`drop_folder.protected`: Documents, Desktop, Downloads, iCloud Drive, a cloud app's folder or another disk): "Your drop folder is in <place>, and macOS can hold a scheduled run there until someone gives a permission. Move it to ~/brain-dropbox/? I make the folder, and you drag your files into it." When `protected` is `null` (the test sent them here), start with "A scheduled run couldn't read your drop folder." instead. A no: `brain ack drop-folder-protected`, commit `brain.json`, and it isn't offered again.
2. **After the yes,** `mkdir -p` the new folder, then say, with the old folder's own path (for `icloud`, as Finder shows it: iCloud Drive and the folders after it): "In Finder, open <old folder>, select everything in it (the folders too) and drag it into ~/brain-dropbox/. If Finder asks about a file with the same name, choose Keep Both. Then say "done"." Until then the brain reads the old folder, so nothing is lost if the user stops here.
3. **On "done",** list the names left in the old folder that aren't in the new one, hidden ones aside: from another disk, Finder copies and the old files stay. Any left: name them, and ask whether to wait or leave them there; the brain won't read them there.
4. **Change the `Drop folder:` line** ("The `AGENTS.md` lines" below), commit `setup: drop folder`, and check that `checks.drop_folder` passes and `drop_folder.protected` is `null`. Say: "New files go in ~/brain-dropbox/ from now on. What your brain already took in isn't taken in again: it knows each file by its contents."
5. With a schedule on this computer, run its test (brain-catch-up references/schedule.md section 4).

Never tell the user to give `node`, or the agent, Full Disk Access: it opens every file on the computer to it, and an update of Node may undo it.

## The folder for your files

One for each brain: two brains reading one folder take each other's files (spec/setup.md §7, item 4). It is made with the first project, at `brain status`'s `setup.drop_folder.proposed`, and said, not asked; `mkdir -p`, then the `Drop folder:` line ("The `AGENTS.md` lines"). Never fall back to `~/brain-dropbox/` yourself when `proposed` is another.

- **`default_read_by` set:** `proposed` is named after this brain, because another one reads `~/brain-dropbox/`. Say so in half a sentence.
- **`exists` true:** the folder is there already, and what is in it is read the next time the brain catches up. Say so.
- **"Change my drop folder" to a folder another brain reads** (a `folder` in `others`, compared after expanding `~`): don't apply it. Say "~/brain-dropbox/ is read by your brain at ~/GitHub/brain, so both brains would take each other's files. Choose another folder." and offer `proposed`. A brain this computer doesn't know can't be seen, which is why a folder that exists is always named.

## The language

Setup speaks the language of the user's first message, and the map's list says it in one line, with the notes' language, for the same yes (spec/setup.md §18, §19.3). What that yes writes:

| The line's answer | Written |
|---|---|
| Spanish, in any spelling and in either language | the line `Language: Español`, and `brain config set settings.language '"es"'`. Everything is in Spanish from then on, with [es.md](es.md) |
| any other language | the `Language:` line only |
| two languages, one to be spoken to in and one for the notes | each as said |
| a `Language:` line that was already there, kept | nothing |

- **Changed later:** "talk to me in Spanish" is `brain config set settings.language '"es"'`; "answer in English" is `brain config unset settings.language`. The `Language:` line changes only when they ask for their notes too. Commit `brain.json` and `AGENTS.md` (`settings: language`), push per `settings.push`, and answer in one line, in the new language: "From now on I speak to you in English. Your Notion space keeps its names, and the notes you have stay as they are."
- **The Notion space** keeps the language it was made in: never offer to convert it.

### Spanish replies, offered once

After an upgrade you ran, or when setup is finished, and only in a session. All three must hold: the `Language:` line names Spanish, `brain config get settings` has no `language`, and `brain log find language` has no line (`LOG_UNREADABLE`: ask nothing). Ask once, in the language the user writes in: "Your notes are in Spanish. Shall I speak to you in Spanish too, with the program's messages? Your Notion space keeps its names. (yes / no)"

- **Yes:** `brain config set settings.language '"es"'`, `brain log language - answer=yes`, and commit (`settings: language`).
- **Anything else:** `brain log language - answer=no`, commit, and never ask again.

## How the brain talks to you

The response style (decision 0081, spec/setup.md §7). It shapes only what you write in your own words; text a command returns that a skill shows exactly as returned stays as it is.

- **What the line shows:** read `brain status`'s `settings.style` (its `preset` and each dial's effective value). The preset's name when every dial has the preset's value (`Standard`, `Simple`); else `Custom:` and the three values in words (`Custom: plain words, short answers, the answer first`). A new brain has no `settings.style`, so the line shows `Standard`.
- **Standard is the default,** and nothing is written for it.
- **Custom** ("style: custom"): ask the three dials in one message, each with its levels and what it changes, Standard's level first:

  ```text
  Choose one level for each, or say "keep" for the first:
   - Explaining: some (a new term is defined once) · expert (no terms defined) · plain (no jargon, and an example for each term)
   - Length: normal · short (at most five items at a time, "more" shows the rest) · full (the details and the reasons)
   - What comes first: context first · the answer first (and "step 3 of 5" in work with several steps)
  ```

  Say the three choices back in one line for the yes.
- **The value written:** Standard `'{ "preset": "standard" }'`, Simple `'{ "preset": "simple" }'`, Custom the three dials with no preset (`'{ "explain": "plain", "length": "normal", "directness": "answer-first" }'`).
- **From the next message on,** answer in the new style: the brain's `AGENTS.md` now has it (or, for Standard, no longer has a style block).

## The status line

One line with what is waiting. The first reply of a session in the brain says it, in Claude Code and in Codex, without being turned on (decision 0189). Nothing waiting, or setup not finished: no line. The line under the prompt is Claude Code's only, and off until the user asks for it on the screen or with "show my brain in the status line". Offer it nowhere else.

**Line 14, after its colon and under it:**

| `settings.status_line` | After the colon | Under it |
|---|---|---|
| absent, or `show` `on` without the line under the prompt | `in my first reply` | in Claude Code, the screen's two choices; in Codex, "Say "remove it" to stop saying it." |
| `show` `on`, and the brain's `.claude/settings.json` has the `statusLine` command `brain status-line` | `in my first reply and under the chat` | "Say "remove it" to stop saying it." |
| `show` `off` | `off` | in both agents, "Say "show my brain in the status line" to have it again." |

- **On "show my brain in the status line":** `brain status-line on --agent <claude|codex>`, the agent you are running in, then commit `brain.json`, and with Claude Code the brain's `.claude/settings.json`.
- **Claude Code** shows it under the prompt, only in sessions in the brain folder, and only once the folder is trusted: until the user accepts the trust question, it stays blank. The user's own settings aren't touched.
- **Codex** has no such line: its first reply says it, and `on` only brings that back after a "remove it".
- **"Remove it"** ("turn off the status line"): `brain status-line off`, which puts back what was there and stops the line in the first reply too. Commit the same files, and say: "Done. I won't say what is waiting any more, in my first reply or under the chat."

## Changing the response style

The user asks in their own words, in any session in the brain: "talk to me more simply", "shorter answers", "more detail", "skip the jargon", "get to the point", "go back to normal". This is not a setup step: it writes no `setup` log line, and it works whether or not setup has finished (spec/setup.md §7.1).

1. **Map the request to one write,** with `brain config set` (it rewrites the style block in `AGENTS.md` and reports it in `files`):

   | Asked | Write |
   |---|---|
   | the whole style: "talk to me more simply", "simple mode" | `brain config set settings.style '{ "preset": "simple" }'` |
   | back to the default: "go back to normal", "use Standard", "talk to me as before" | `brain config set settings.style '{ "preset": "standard" }'` |
   | how much it explains: "skip the jargon", "explain more" · "you don't need to explain terms" · "explain like before" | `settings.style.explain` `'"plain"'` · `'"expert"'` · `'"some"'` |
   | length: "shorter answers" · "more detail", "longer answers" · "normal length" | `settings.style.length` `'"short"'` · `'"full"'` · `'"normal"'` |
   | what comes first: "get to the point", "answer first" · "give me the context first" | `settings.style.directness` `'"answer-first"'` · `'"context-first"'` |

   A whole-style write clears every dial set before; a dial write keeps the other keys. A request that maps to none of these, or to two that pull apart ("simpler but more detail"), gets one question naming the choices, and nothing is written before the answer.
2. **Read `files`:** `AGENTS.md` `skipped` (warning `AGENTS_BLOCK_NOT_FOUND`) means the setting is saved but the brain's instructions don't show it: say "Saved, but your AGENTS.md has lost its markers, so the brain can't follow it yet. Run `brain upgrade` to restore them." and go on to commit.
3. **Commit** `brain.json` and `AGENTS.md` when they changed, as `settings: response style`, then push per `settings.push`.
4. **Answer in one line, in the new style:** what changed ("From now on: plain words, short answers, the answer first."). When `brain status` lists `repos`, or the user has linked a folder with `brain link` (the brain keeps no list of those, so add it when unsure), add: `Linked folders follow the next time brain link runs there, or brain upgrade for a linked project registered in the brain.`

The working principles and reply rules in the rules block are not part of the style and don't change with it.

## The `AGENTS.md` lines

`Drop folder: <path>` and `Language: <name>` go under the `## My rules` heading, which follows the rules block's end marker `<!-- ultimate-brain:rules:end -->`. Upgrades never touch anything after that marker.

- Each line on its own, after the heading's comment.
- An earlier line of the same name anywhere after the marker is replaced, not duplicated.
- The heading missing: add `## My rules` at the end of the file first.
- **The rules block's markers missing** (no `<!-- ultimate-brain:rules:start` line or no `<!-- ultimate-brain:rules:end -->` line, or out of order): write nothing. Say: "Your AGENTS.md has lost the markers around the brain's rules, so I can't tell where your own rules start. Run `brain upgrade`, or restore the markers by hand, then say "set up my brain" again." Setup stops there.
- Edit only these lines; the rest of the user's rules stay byte for byte.
