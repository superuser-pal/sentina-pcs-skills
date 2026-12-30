# A note kept off Notion

"Keep this one on my computer" («deja esta nota en mi equipo»), "keep this off Notion", "don't put this in Notion", about a note: it stays off Notion, Claude Desktop's answers and the context packs. It still goes to the backup. A session in the brain, or in a linked repo on this computer, still reads it. The contract is spec/eligibility.md §18 (decisions 0157, 0189).

**"This must never leave my computer"** («que esto nunca salga de mi equipo»), "not on GitHub either", "nowhere online": another request, which this mark doesn't meet. Write nothing, and go to [the section below](#this-must-never-leave-my-computer).

**Only on the user's word.** Never suggest it, never add or remove it on your own, and never in a run without the user. "Keep this one local" about a task is another thing: brain-workflow.

## Where Notion shows it

`brain sync shows <id> --json`, before you mark it. It writes nothing. A decision or a question has no page of its own, and its title still reaches a Brief, a Decision log, a Document or a report. Say what it gives, each page by its title:

| It gives | Say |
|---|---|
| `own` | its own page; `type` `task`: its task |
| `pages`, `shows` | that page shows it |
| `pages`, `may_show` | that page **may still show** it. With `local` true the page stays until the user deletes it |
| `pages`, `cant_tell` | you **can't tell**: they write that Document's text in Notion |
| `not_compared`, above zero | in one line, how many pages you can't tell about: with something not published yet, written in Notion, Factory overviews |

- A project's page is its Brief and Decision log, an Area's its brief: "the Decision log of Office move". A `title` of `null`: name the page by its `type`.
- Both lists empty: "I found no page in Notion that shows it", never "it isn't in Notion".
- **Every time,** in both replies below: "Another page can still name its subject in its own words, and so can a task made from it: I can't find those."

## What to call the backup

`gh repo view --json isPrivate` in the brain's folder. `true`: "your private backup". `false`: "your backup, which anyone can open right now", and offer to make it private (brain-setup references/backup.md, check 3). It can't tell: "your backup". `git remote get-url origin` fails: there is no backup yet.

## Mark it

1. **Find the note** with `brain query --candidates "<its name>"`. Two that fit: ask which. During an ingest, mark it before the publish step. Then find where Notion shows it, above.
2. **Write `reach: local`** as a line of its frontmatter, and change nothing else. It is the one line this skill writes in a note by hand: no command does it.
3. **The note is `reviewed`:** `brain mine <id> --field reach`, so the change counts as the user's.
4. **It is a source:** its transcript or meeting, its other versions, its attachments and a Document kept whole from it follow it. The notes drawn from it don't: name them and ask once whether they stay off Notion too.
5. `brain views`, so the Briefs, Decision logs and Areas are written without it.
6. `brain lint`, then commit the note and what those commands changed: `local: keep a note off Notion`. Push per `settings.push`.
7. **`pages` has one, `local` false:** publish, so that the page loses it. As SKILL.md, "Finish", says of publishing: `settings.publish` `auto`, do it now; `ask`, ask once, in the message below. None: publish nothing for this. A `cant_tell` page keeps what the user wrote there: say so.
8. **Tell the user,** all three limits every time, in plain words:
   - **The backup:** "It still goes to your backup, as every note does", with the name found above. With none: "Your brain has no backup yet. Once it has one, this note goes there too." Never say that a note is only on this computer.
   - **Notion:** each page that shows it. Another note's page: "keeps it until the next publish", or, once published, "no longer shows it; its page history in Notion still does". Its own page: "That page stays there, as it is, until you delete it yourself." Never remove, archive or empty a page.
   - **Other pages:** "Another page can still name its subject in its own words, and so can a task made from it: I can't find those. Tell me if one should stay off too."

```
Done: "Close the Lisbon office" stays off Notion, Claude Desktop and your context packs from now on.
It still goes to your backup, as every note does.
In Notion, the Decision log of Office move and the brief of Operations show it, and keep it until the next publish. Shall I publish now?
I can't tell about 3 Documents whose text you write in Notion.
Another page can still name its subject in its own words, and so can a task made from it: I can't find those. Tell me if one should stay off too.
```

A meeting or a source also has a page of its own: "It has its own page in Notion. That page stays there, as it is, until you delete it yourself."

## "This must never leave my computer"

The brain can't promise that: the backup takes the whole brain and keeps every earlier version, and this chat already went to the company behind the agent. **Before the user answers, write nothing:** no `reach: local`, note or log line, no commit, no push, not even of a commit that already waits, and nothing in Notion.

1. **Find the note** as above. For something the brain doesn't hold yet, go to step 3.
2. **Look for its copies,** by reading only. Name what you find, and no copy that isn't there:

   | Copy | How to know |
   |---|---|
   | The backup and its history, called as above | `git log --oneline @{u} -- <its path>` gives a commit. Only in a commit not pushed yet: "It isn't in your backup yet. The next backup takes it there." With no `@{u}` there is no backup yet: say so |
   | The pages in Notion, and their page history | "Where Notion shows it", above. For a meeting or a capture, its own row is the original |
   | The original in its app | a source with `pulled_by` |
   | Notes drawn from it | `git grep -l <its id>`, without the index, the log and the views: by title. Each has copies of its own |
   | A context pack | `git log --oneline -S "<its title>" -- packs` gives a commit: a pack held it, and only the user knows whether they uploaded it |
   | This chat | always |

3. **Say it and ask once,** then stop and wait:

   ```
   I can't promise that. "Close the Lisbon office" already has these copies outside your computer:
   - your backup, and its history
   - in Notion, the Decision log of Office move and the brief of Operations, which show it
   - this chat, which went to the company behind me
   The note "Lisbon team" was drawn from it, and has copies of its own.
   I can't tell about 3 Documents whose text you write in Notion.
   Another page can still name its subject in its own words, and so can a task made from it: I can't find those.
   Shall I keep it off Notion, Claude Desktop and your context packs from now on? Those pages lose it at the next publish, and your backup still gets it. Or leave it as it is? I have changed nothing yet.
   ```

   For something not in the brain yet, the question is: "Shall I leave it out of your brain? Your brain then has no copy of it. If you keep it in a file outside your brain's folder and your drop folder, a service such as iCloud or OneDrive may still copy that file. Or take it in and keep it off Notion? Your backup gets it then."
4. **On their answer:** "keep it off" is "Mark it" above; "leave it" writes nothing.

- **Offer no removal you can't make.** Never offer to clean the backup's history, to delete the page in Notion, or to turn the backup off. The user can delete the note's own page, and an uploaded pack, themselves: say so if they want fewer copies.
- **Never say that it is safe now,** or that it no longer leaves the computer.

## Share it again

On the user's word, take the line out, then steps 3, 5 and 6 (`local: share a note again`). The next publish sends it like any other note.

## Afterwards

- **Never write its title, its id or what it says** in the Catch-up row, the weekly review, a task or any other text for Notion. The commands refuse or leave out a link to it; none of them sees a name in plain prose.
- **A proposal about it** is decided here, in the session, as any other.

| A command answers | Do |
|---|---|
| `REPORT_STAYS_LOCAL`, from `report new` | the report is written and stays off Notion: say so, and offer a version without those notes |
| `LOCAL` in `skipped`, from `sync render` | nothing: it is as the user asked |
| `INPUT_INVALID`, from `weekly record`, for a line or proposal that names one | leave that line or proposal out, and run it again |
| `INPUT_INVALID`, from `sync tasks`, for a meeting, source, question or item that is local | no task is made from it. If the user wants one, ask for its words and use `--direct` |
| `INPUT_INVALID`, from `source check`, for an original that is local | show the changed text in the session instead of a row in the Inbox |
