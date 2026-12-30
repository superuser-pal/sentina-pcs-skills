# The end of setup, and what is offered after it

## 1. The end

The moment step 6 is done, or when `brain status` has no `next` and `finished` is `false` (an earlier version did the steps): log `step=finished result=done`, commit `setup: finished` and send it to the private copy, **before** saying anything. Whoever leaves now has finished.

```text
That's it: your brain is ready, and you have already used it.

What you have now:
- the map of your work, in your brain and in Notion
- <project>, with what you chose for it
- a private copy that only you can open

From now on, write to me here whenever you like:
- ask: "What did we agree with Robin?"
- bring something: "Save this in my brain", with a file or some notes
- tell me what changed: "The client moved it to 15 May". I show you the old date and the new one before I change it.

Your other areas and projects are here when you want them.
```

- **Each line only if it is true now:** what isn't in Notion isn't said to be there, a private copy you couldn't check is "I couldn't check your private copy.", and one that anyone can open is said in [private-copy.md](private-copy.md)'s words, never as private.
- **The examples** use a name and a date of theirs.
- **A quiet check that failed** is one line after the list, with its fix as a question: "One thing to look at: Robin Vale is there twice. Shall I join the two?"

## 2. After the end, one at a time

Four offers, in this order, each once, each waiting for its answer before the next. "Later" or another subject ends them: say nothing more about it. Another day, only "set up my brain" brings back what was never answered: the report while `setup.report` is `null`, then the schedule.

1. **The setup report,** in the same message as the end: [report.md](report.md).
2. **The schedule:** part 3.
3. **The Notion token,** only when a schedule was installed: [notion.md](notion.md), "Your Notion token". After any other answer to the schedule, never mention it.
4. **The text for Claude or ChatGPT:** brain-connect-notion's [references/apps.md](../../brain-connect-notion/references/apps.md), "When to offer it".

## 3. The schedule

Skip it when `settings.schedule` is set or a `schedule` line is there (`declined` with `reason=schedule-unsupported` doesn't count).

Follow brain-catch-up's [schedule reference](../../brain-catch-up/references/schedule.md), sections 1 to 4, for both jobs at once: its one question, the install, at most one step in a terminal, then the test run and the checklist.

- **In Codex or ChatGPT's app,** say first: "A scheduled run in Codex isn't ready yet: use Claude Code for the schedule." When `notion_token.path` is `agent`, add once: "A scheduled run in Codex reads Notion with your token. Without it, schedule with Claude Code, or say catch up yourself." With Claude Code installed, offer the schedule with it. Without it, offer nothing more: "Until then, say "catch up" whenever you want." Install one with Codex only if they still ask.
- **Done** (one job or both): log `step=schedule result=done`, commit.
- **No to both:** `brain config set settings.schedule '"off"'`, log `step=schedule result=declined`, commit, and say "Fine. Say "catch up" whenever you want, or "schedule my brain" if you change your mind." Go to offer 4.
- **No answer:** write nothing.
- **An install fails:** say why in one line (the reference's "What `install` answers"), log `step=schedule result=failed reason=<code>` (`AGENT_NOT_FOUND`, `BRAIN_NOT_GIT`, or `schedule-not-loaded` for `SCHEDULE_NOT_LOADED`), and offer to try again or leave it. After `FOLDER_PROTECTED`, `AGENT_NOT_FOUND`, `BRAIN_NOT_GIT`, `BRAIN_CLI_NOT_FOUND` or `SKILL_MISSING` nothing was written: ask for the times again once the cause is fixed.
- **`brain status`'s `folder.protected` isn't `null`** (a Mac holds back what runs there with nobody present): look before the question, don't ask it, and install nothing. The program refuses there too, with `FOLDER_PROTECTED`. Log `step=schedule result=failed reason=folder-protected`, commit, and say "Your brain is in a folder that your Mac protects, so it may never start there on its own. Say "catch up" whenever you want." A schedule already installed stays.

### They only have the Claude app

A scheduled run needs the `claude` command. Before the question, look with `brain schedule install catch-up --agent claude --model <Sonnet's full id> --dry-run --json`, which writes nothing. It is missing when the answer is `AGENT_NOT_FOUND`. Then, **before the yes,** put this in front of the reference's question. Nowhere else in setup is it mentioned.

> For this your computer needs one more piece: Claude's own command, which works when the app is closed. I install it from Anthropic, and then you sign in to Claude once more, in a terminal. It's the same account.

**After the yes:**

1. **Install it** with Anthropic's own installer, saved to a file in a temporary folder and then run, never piped: `https://claude.ai/install.sh` with `bash` on macOS, `https://claude.ai/install.ps1` with `powershell -ExecutionPolicy Bypass -File` on Windows. Then look again as above: the brain finds the command where that installer puts it, whatever the `PATH`. Still `AGENT_NOT_FOUND`: say so in one line, log `step=schedule result=failed reason=AGENT_NOT_FOUND`, and offer to try another day.
2. **Install the jobs,** as the reference's section 2 says.
3. **The one step in a terminal** is then one whole line, with the brain's launcher and folder by their full paths, since a new terminal may find neither:

   > One last step, in a terminal of your own, not in this chat. Paste this line and press Enter. Your browser opens: approve it, and you're done. Tell me when it says Saved.

   On macOS:

   ```sh
   "<launcher>" schedule sign-in --brain "<brain folder>"
   ```

   On Windows, in PowerShell:

   ```powershell
   & "<launcher>" schedule sign-in --brain "<brain folder>"
   ```

   With `FOLDER_TRUST`, the same line opens Claude in the brain folder first. Claude too goes by its full path, where Anthropic's installer puts it:

   ```sh
   cd "<brain folder>" && ~/.local/bin/claude; "<launcher>" schedule sign-in --brain "<brain folder>"
   ```

   ```powershell
   cd "<brain folder>"; & "$env:USERPROFILE\.local\bin\claude.exe"; & "<launcher>" schedule sign-in --brain "<brain folder>"
   ```

   and you add: "Claude opens first: choose to trust this folder, then type /exit. After that your browser opens."
