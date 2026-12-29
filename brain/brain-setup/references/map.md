# Step 2: the map

The map is the user's work in one short list: who they are, the Areas they look after, the Projects they have now, and the people and companies in them. They tell it their way, see one list, and say yes once. Notion isn't mentioned before the map is saved.

The writes are those of the ultimate-assistant skill's `references/ramble.md`, "Seeding". This file holds what the user reads, what goes in the list, and the order.

## 1. Ask

The first thing a new user reads, whatever they wrote:

```text
Hello! Your brain is empty, so let's start with your work. It takes about 10 minutes, and you can stop whenever you like.

I'll make a short map of it: your areas (what you look after all the time, like clients or money) and your projects (what has an end, like a new website).

Tell me about your work, any way you like:
1. Just tell me, as you'd say it out loud. What do you do, and what are you working on these days?
2. Do you use ChatGPT or another AI? It may know most of this already. Say "2" and I'll give you a question to paste there.
3. Do you have a document that explains it? Drag it here.

One way is enough, and so is a short answer. Nothing is saved until you say yes.
```

- **They already told you something about their work** in that first message: don't show this. Go to the list with what they said.
- **"2", or a text from another AI:** the brain-ingest skill's `references/choosing.md`, "2. What another AI knows about their work", steps 1 to 4: its prompt, the names they want, and nothing else kept. Its lines go in the list below, marked.
- **A document:** showing it is the yes to read it, whole and here (`markitdown "<file>"`, its text never written in the brain). Take only Areas, Projects and the people in them. Its text isn't saved now: say once that the document itself can come in later, with its project.
- **A folder:** say that a folder comes with its project, in a few steps, and ask them to tell you about the work itself.
- **A mix** goes in one list.
- **What they said gives no Area, or no Project:** ask one question, once ("What are you working on now that has an end?"). One of each is enough to go on. Never ask for more names, for an email, for a job title or for goals: what isn't said stays out.

## 2. The list

Read the brain first (`brain index --json`) and match each name against it, by title and aliases: what is there shows as `already in your brain` and isn't made again.

```text
Here is your map. Nothing is saved until you say yes.

You
1. Sam Rivera, who runs a small interior design studio
Areas: what you look after all the time
2. Clients. To keep an eye on: budgets and dates
3. The studio's money
Projects: what has an end
4. Harbor Lane renovation, in Clients: the kitchen and the bathroom, ready by spring
5. New website, in Clients: show the last three jobs (from ChatGPT)
People and companies
6. Harbor Lane Homes, the client of 4
7. Robin Vale, site manager at Harbor Lane Homes, in 4
Language
8. I'll speak to you in English and write your notes in English

Is it right? Tell me what to change by its number ("5 is called Portfolio", "take out 3"), or say "yes".
```

- **You:** the name they go by (`owner.name` in `brain.json` is a first guess, from the computer), what they do when they said it, and any other name or work email they gave. If they use another name in their emails, they correct this line. Never ask for one.
- **Areas:** the name, and `To keep an eye on:` only when they said what matters there (1 to 8 short things; it is the Area's `track`). A Project needs an Area: with none said, propose one, and the list is where they correct it.
- **Projects:** the name, its Area, and one line in their words. `Status` is Active and isn't shown; one they said is paused, planned or done says so.
- **Two or more separate parts of their life** (a job and a business, work and family): one more group above the Areas, `Domains: the big parts of your life`, each Area naming its own. With one part, no Domains and no word about them.
- **People and companies** the user named, each with where they belong. A company is an Org.
- **Language:** the language they write to you in, for both; "speak to me in Spanish and write in English" is as good.
- **A line from another AI** ends with `(from ChatGPT)`, whichever AI it is. A date, an amount or a decision only that AI gave is a line of its own that asks, as choosing.md says, and needs its own answer.
- **A to-do or an idea** they mentioned isn't in the map: say after the yes that you can keep it once the private copy is made.
- After a change, show the list again, whole when it is short, else the lines that changed. "Yes", "ok", "looks good" are the yes to all of it. "Yes, but 5 is called Portfolio" is the change and the yes. A no saves nothing.

## 3. After the yes: save it, in one go

No second question. In PowerShell, read [settings.md](settings.md), "A setting from PowerShell", before the first `brain config set`. In this order:

1. **Domains, only when the list has them:** `brain modules on domains`.
2. **One batch,** `brain note new --input <file>`, checked with `--dry-run` first: the source, Orgs, Domains, Areas, Projects, People, as the ramble's rows write each, ids from `brain id new <type> --count <n>`.
   - **The source** of the user's words: `"type": "source"`, `"title": "Setup: my work (owner ruling)"`, `"file_date"` today, `frontmatter` `{ "source_key": "agent:<agent>/<YYYY-MM-DD>-setup-seeding", "kind": "note" }`, body = what they said and their answers to the list, word for word. For a document: its file name and the lines they agreed. Every note lists it in `sources` by its id (`src-…`). A text from another AI is a second source (choosing.md, step 5), listed too by each note made from it.
   - **Each person** is in the `people` of the Project they were named with, and a client Org is its `client`.
   - **The user** is a person note of their own: `title` the name of line 1, `aliases` the other names and work emails they gave, `summary` what they do. One that exists is used, not doubled.
   - Tell what you word yourself by [the writing reference](../../brain-query/references/writing.md).
3. **The people are reviewed by this same yes** (spec/setup.md §19.3): `brain proposal new` with one `{ "kind": "review_notes", "source": "<the source's id>", "subject": "My map", "notes": [<each person of the list, the user and the ones already in the brain that are still drafts>], "note_passages": { "<per- id>": ["<the source's id>"], … } }`, then `brain apply` with one decision on it: `"action": "approve"`, `"decided_by": "chat"`, `"decided_at"` now, `"note"` their words. Only in this first map: a person found later starts as a draft.
4. **Who the user is:** `brain config set owner.person '"<per- id>"'`.
5. **The language:** the `Language:` line and, for Spanish, `settings.language` ([settings.md](settings.md), "The language", "The `AGENTS.md` lines").
6. **The usual settings,** each only when it isn't set yet: `brain config set settings.markitdown '"on"'` and `brain config set settings.gh '"on"'`. The rest of a new brain is already as it should be.
7. `brain index`, `brain views`, `brain lint`.
8. **Log and commit, together:** `step=map result=done from=<told,pasted,document> areas=<n> projects=<n> domains=<n>` (only the ways used, joined by commas; the counts of the list, the ones already in the brain included), then `step=identities result=done`; commit `setup: my map`. A command that failed is fixed and run again: the map is `done` only when all of it is saved.

Then say it, and go on to Notion ([notion.md](notion.md)) in the same message:

> Your map is saved in your brain: <n> areas, <n> projects and <n> people. I used the usual settings; say "show my settings" to see or change them.

## Later

- **"Change my map", "add a project":** an ordinary change, at any time and without waiting for the private copy: a new Area or Project by the ultimate-assistant skill's ramble, a correction by brain-apply. Never the whole list again.
- **A map agreed on an earlier version** is done: nothing of it is asked again, and its people stay as they are.
