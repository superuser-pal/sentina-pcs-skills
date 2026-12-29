# Step 4: the private copy

A copy of the brain in the user's own GitHub account, that only they can open. It comes right after the map, and nothing more goes into the brain until it works (SKILL.md, "Nothing more goes in before the private copy"). It is "your private copy" or "your backup" in everything they read, and "where files are kept safe online" when they ask what GitHub is.

## 1. Say what it is, and ask

> Your map is saved, but on this computer only. Let's keep a private copy so you never lose this. It goes to GitHub, a free service that keeps files safe online, in an account that only you can open. It takes about 5 minutes. Shall we?

**It is asked once.** A yes to SKILL.md's "Next: a private copy" line, or asking for the copy themselves, is already the yes: say this without "Shall we?" and go straight on to part 2.

- **No, or "later":** "That's fine. Your brain is on this computer only, so I'll take nothing more in until there is a copy. Say "make my private copy" when you want it." Log nothing. The map can still be corrected, shown and asked about.
- **An `origin` is there already** (`checks.remote` passes), from an earlier version or an earlier chat: don't ask. Make "The check" below; when it passes, log `step=backup result=done`, commit, and say nothing but the last message.

## 2. Sign in to GitHub

`gh auth status --hostname github.com` first: signed in, skip this part without a word. Not signed in:

1. Start `gh auth login --hostname github.com --git-protocol https --web` **in the background** and read what it prints: a one-time code and a page. It waits for the user, for up to 15 minutes.
2. Give both, with the code it printed:

   ```text
   Three things to do in your browser:
   1. Open https://github.com/login/device
   2. Sign in. If you have no account, make a free one there first, then open the page again.
   3. Type this code: <code>. Then choose "Authorize".
   Tell me when it's done. I never see your password.
   ```

3. On "done", `gh auth status --hostname github.com` again. It passes: `gh auth setup-git --hostname github.com`, and go on. It doesn't: look at what the command printed; a code that ran out gets a new one, once.
4. **No code came out** (the app doesn't let the command run, or it ended by itself): give the one line, whole, with `gh`'s full path when it isn't found by its name, and wait:

   > I can't open the sign-in from here. Open the Terminal app on your computer, paste this line, press Enter and follow what it says. Then come back and say "done".

   The line is `gh auth login --hostname github.com --git-protocol https --web`. On Windows the app is called PowerShell.
5. **Still not signed in:** log `step=backup result=failed reason=gh-signed-out`, commit, and say "GitHub didn't let you in, so there is no private copy yet. Nothing is lost: your brain is on this computer. We can try again now or another day."

Never ask for a password, a code or a key in the chat. The brain keeps the name and the address it saves with: signing in changes neither.

## 3. Make it

1. **No `origin`:** `gh repo create <brain folder name> --private --source <brain folder> --push`, on the brain's working branch. The name is taken: try `<brain folder name>-2`, and so on, without asking; say the name at the end. Another failure: reason `remote-failed`.
2. **The check,** below.
3. **It passes:** `git push -u origin <working branch>` when the branch has no upstream yet, then `git remote set-head origin <working branch>`, so that `brain status` finds the working branch from then on. Log `step=backup result=done`, commit `setup: private copy`, and send that commit too.
4. **It fails:** log `step=backup result=failed reason=<code>`, commit, say the fix below, and stop here.

Then say:

> Done: your private copy is in your GitHub account, as <name>, and only you can open it. From now on I keep it up to date by myself.

## The check

Made here, on coming back, and before the first thing taken in in each chat until setup ends. Two things, in the brain folder:

1. **It is private:** `gh repo view --json isPrivate` says `true`.
2. **Everything reached it:** `git push` succeeds, or has nothing to send. With changes waiting and no upstream, `git push -u origin <working branch>`. Never before 1 passes.

| What happened | Log | Say |
|---|---|---|
| both pass | `step=backup result=done`, only when its latest line isn't `done` | nothing more, or "your private copy is up to date" on coming back |
| no internet, GitHub out of reach, a time-out | nothing: you couldn't check | "I couldn't check your private copy." |
| not signed in | `result=failed reason=gh-signed-out` | "GitHub asks you to sign in again." Then part 2 |
| `isPrivate` is `false` | `result=failed reason=remote-public` | "Anyone can open your copy on GitHub right now. Shall I make it private?" On the yes, `gh repo edit --visibility private --accept-visibility-change-consequences`, then the check again. On a no: "Then nothing more goes in until only you can open it." |
| `gh` can't open it (deleted, another host, no access) | `result=failed reason=remote-failed` | "I can't open your copy on GitHub: it may have been deleted or moved. Shall I make a new one?" On the yes, `git remote remove origin`, then part 3 |
| the send is refused | `result=failed reason=push-failed` | [backup.md](backup.md)'s words for that failure, and "fix my backup" |

**`done` needs both, in the same chat.** A copy that is private but didn't get everything isn't done, and neither is one you couldn't look at.
