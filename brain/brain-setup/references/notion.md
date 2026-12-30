# Step 3: the map in Notion

The map is saved; now the user sees it. They make their own copy of the template, connect you to Notion, and find their Areas and Projects there. Every Notion read and write goes through the Notion MCP (decision 0015); this skill builds nothing in Notion's structure (decision 0022). Do only what `open` names: `notion-mcp` is parts 1 and 2, `databases` and `connect` part 3, `map-shown` parts 4 and 5.

**In a Spanish space** (`notion.language` is `es`): every name below is the space's Spanish one, by brain-connect-notion's references/spanish-space.md, and the texts to paste come from `<product.path>/notion/es/`, under the same file names, with the line that follows the minutes prompt. In an English space they are the English ones, also when you speak Spanish to the user.

## 1. Their own space

With the link, say what they get; then one thing at a time. "Notion is where you'll see your brain: your map now, and what it learns later. You need a Notion account. The free plan works to start, and holds up to 5,000 blocks (its lines and paragraphs)." The rest on each plan, only when asked, is in `<product.path>/docs/setup.md`, "Without Notion AI".

**Look before you give the link.** The template is copied once: a second copy makes two Brain Data pages, and nothing in the log says that one was made. The first row that fits:

| In this chat | Then |
|---|---|
| the latest `connect` line says `database-missing`, and a search for both names finds a copy other than that one | no link: part 2, item 3 |
| the latest `connect` line says `database-missing`, and no other copy is found | ask "Your copy of the template wasn't whole. Did you already make a new one?" Yes: part 2. No: the link |
| the space was connected before (a `connect` line done, `checks.databases` passing or a `template_version`) | no link: part 2 |
| you have Notion tools, and a search for both names, **Brain Data** and **Datos del cerebro**, finds one or more | no link: part 2, item 3 |
| the map was agreed in this chat | the link |
| you have Notion tools, and the search finds none | ask "I'm in your Notion, and I don't see a copy of the template there. Did you already make one?" Yes: part 2, "Not found". No: the link |
| you have no Notion tools | ask how far they got, below. 1: the link. 2: part 2. 3: part 2, "Back and still none" |

```text
How far did we get in Notion?
1. I haven't started
2. I made my copy of the template
3. I made my copy, and I connected you too
```

1. **The template,** only on a row that gives the link. Read `<product.path>/notion/TEMPLATE.md` and give the user its link (the row **Link**; with `settings.language` `es`, the row **Link in Spanish**): "Open this link and choose Duplicate, at the top right: <link>. Notion makes your own copy. Tell me when you see it."
   - **`es`, and no row Link in Spanish:** give **Link**, and say: "The Spanish template isn't out in this version, so this one is in English. I still speak to you in Spanish; the names in Notion are in English and stay so."
   - `TEMPLATE.md` missing or without a link: say so, and give the checklist's text (`<product.path>/notion/CHECKLIST.md`), one part at a time in the chat, as for a user who prefers to build the space.

## 2. Connect you to Notion

1. **This chat has Notion tools already:** skip to 3. Otherwise say "Now let me into your Notion, so I can put your map there." and give the steps for the agent and the way they use it (the app, or a terminal) from the brain-connect-notion skill, "Connect your agent to Notion", hosted way first. End with "Then come back here and say "done"."
2. **On "done", and still no Notion tools here:** "Open a new chat in this same folder and write anything: I'll go on from here." Log nothing: it isn't checked until they are back. Back and still none: log `step=notion-mcp result=failed reason=notion-unreachable`, commit, and give the steps again, asking what they saw.
3. **Check:** search for the page **Brain Data** or **Datos del cerebro**, both names.
   - **Found once:** log `step=notion-mcp result=done`, commit `setup: notion`, and go on. When they didn't tell you in this chat that they made it, say which one it is, by its topmost page: "I found a copy of the template in your Notion, in "<top page>", so I'll use that one. If it isn't yours, tell me." It isn't theirs: the link (part 1).
   - **Not found:** log `result=failed reason=brain-data-not-found`, and say "I'm in your Notion, but I can't see your copy of the template. Is it in the same Notion account you signed in with? If it is still being made, wait until it opens and say "check again"."
   - **Found more than once:** the one whose databases `brain.json` already holds, unless the latest `connect` line says `database-missing`. Otherwise ask, and never pick one yourself. The others stay untouched.

     ```text
     I found more than one copy of the template in your Notion:
     1. <top page>, made on <day>: <link>
     2. <top page>, made on <day>: <link>
     Which one shall I use? I won't touch the others.
     ```

## 3. Store the databases

Nothing to ask. Run the brain-connect-notion skill's procedure, steps 1 to 5, 7 and 8, with these differences: in its step 1, part 2's item 3 says which copy; its step 0 (the usual modules are on), step 6 (the map said who they are) and step 6a (part 4) are skipped, and its report stays out of the chat. A space with no template version line leaves it unknown; that is not a failure.

A database still missing: log `step=connect result=failed reason=database-missing`, and say "Your copy of the template isn't whole: I can't find <names>. Delete that copy in Notion and make a new one from the link."

Once `checks.databases` passes, remove the Example rows (below), then log `step=connect result=done examples=<n>` and commit `setup: connect`.

### The Example rows (decisions 0084, 0087)

A template published from 0.20.0 carries no Example rows: the search below finds none, and this goes on with `examples=0`. A duplicate of an earlier one carries invented rows that show a filled space, at least one in every database on Brain Data (a Domain, an Area, a Project, a Person, an Org, a Meeting, Tasks, one of them a question followed up, an Inbox row, a Document, a Goal and a Key Result), each titled with the prefix **`Example · `**: the word `Example`, a space, the middle dot `·` (U+00B7), a space, matched exactly, case included. Nothing in the brain may ever be made from one, so they go now, before the map, a sync or an ingest reads Notion.

1. **Only in a duplicate of the template:** `notion.template_version` was stored by brain-connect-notion. Without it (a space built from the prompts, which has no Example rows, or a duplicate whose Template version line was deleted, which can't be told from one), search nothing: log `step=connect result=done examples=0`. The skills that read Notion still leave out any Example row (brain-sync, brain-ingest, brain-catch-up, brain-apply, ultimate-assistant).
2. **Find them.** Query **every database on the duplicate's Brain Data page** (each id stored in `notion.databases`, and `notion.tasks.database` only when it is the Tasks database on Brain Data), whether its module is on or off, for the rows whose title starts with `Example · `, all pages of each (a title `starts_with` filter, or read the titles and match them yourself). Never search a database outside Brain Data, such as the user's own tasks database (decision 0018).
3. **None found:** log `step=connect result=done examples=0`, and go on.
4. **Some found:** show them, one line each with its database ("Projects · Example · Website refresh"), and ask once: "Your template still has these <n> example rows. I'll move them to Notion's trash now, so nothing in your brain is made from them. OK?" On the yes, move each to the trash through the MCP (update the page with `in_trash: true`; `archived: true` on API versions before 2025-09). Query again: none left → log `step=connect result=done examples=<n moved>`.
5. **Declined, or some still there** (a write failed): log `step=connect result=failed reason=examples-left`, say they must go before anything reads the space and that the user may also delete them in Notion, and stop there.
6. **On a resume,** a duplicate whose latest `connect` line isn't `result=done` runs part 3 again: brain-connect-notion's re-run leaves correct ids alone, and the query finds only the rows still there. A row already gone is fine; none left passes at once.

A row the user renamed, so its title no longer starts with `Example · `, is the user's own: leave it, like every row without the prefix.

## 4. Before the map goes there

1. **Who else can edit the space,** when `brain config get notion` shows no `shared`: "Before I put anything there: can anyone besides you make changes in this Notion? (yes / no) If they can, a yes given there waits until you confirm it here with me." Then `brain config set notion.shared true` or `false`, commit `connect: who can edit the Notion space`. No clear answer stores nothing and stops nothing. Never guess it from Notion's members.
2. **What is there already.** Read the names in Areas, Projects, People and Orgs (Domains when the map has them). In a new copy they are empty: go on in silence. **A name that is in the map** is the same thing, never a second one: say "<name> is already in your Notion, so I use that one", and link its note to that row with `brain sync record` (`{ "records": [ { "id", "notion": "<page id>", "synced_at": "<now>" } ] }`). Two rows with one name: ask which. **A row that isn't in the map** stays as it is: say how many there are, and that they can bring them in later with "sync".

## 5. The map, once, and look at it

1. **Publish under the yes they already gave,** whatever `settings.publish` says, the map and the page **What your brain knows** together (brain-sync references/key-context-page.md):
   1. `brain views --json`: `page.id` is that page, written by the program from the map. With `page` `null`, or Documents off, publish without it.
   2. `brain sync render --first --ids <the ids of every note of the map and its sources>,<page.id> --output <first.json>`. The page comes back in `skipped` with `LINKS_WAITING`, since it links to the others: that is right (it comes whole at once when each of them has its page already). Create the others through the MCP, then `brain sync record`.
   3. `brain sync render --pending <first.json> --output <a new file>`, also when no relation was pending: it gives the relations left and the page whole. Write the relations. Create the page with its body as given, read its text back once, and record it with `@notion_body` (brain-sync references/accepted-wording.md, step 6) and `@read`. Again with each new file until no relation is left.
   4. The `publish` log line and the commit, as the brain-sync skill's Push says. Then set each Project's Status (Active, or what they said) on its new page. Never set a Type on a Domain.
   - **Refused `NOT_FIRST`** (a row was linked in part 4, or a publish stopped halfway): publish behind a pull (brain-sync references/publishing.md), with `--plan <plan.json>` in place of `--first` and the same ids. The rest is the same. A page that was made and not recorded is linked by the pull, never made twice. The pull's own new rows and corrections are the user's to decide later: apply none of them here.
   - **The map fails** (Notion doesn't answer, a command stops): log `step=map-shown result=failed reason=<code>`, commit, and say "Your map is saved in your brain, but it isn't in Notion yet: <what happened>. We can try again now or another day." On resume, publish only what has no page yet.
   - **Only What your brain knows fails:** go on. It never holds the map back, and nothing is logged as failed. Written and not read back, record it with `"@notion_body": null`; not written, the next publication has it.
2. **Read it back.** Fetch the pages just made, and look for every Area and Project of the map by its name. **Only this read** makes `step=map-shown result=done`: a page that was sent and not found isn't there. Record what it found by `@read` or `brain log notion-read <id>` (SKILL.md, "Where each thing is"). Log and commit `setup: map in Notion`.
3. **Show it,** with one link:
   - **What your brain knows was read back:** its link, the `page.url` of `brain views --json`.

     > Your map is in Notion: <link>. The page is called "What your brain knows", and it fills in as you work. Have a look: if something isn't right, tell me here and I'll fix it in both places.

   - **It wasn't made, or you couldn't read it back:** the link to **Projects**.

     > Your map is in Notion: <link>. That link goes to your projects: I couldn't finish the page that brings it all together, "What your brain knows". Nothing is lost, and I'll try again the next time I write in your Notion.

   - **Documents is off:** the link to **Projects**, with the first message and without its sentence on the page.

   Never give the link of a page you didn't find. A part with nothing in it yet is "not started", never missing or wrong.
4. In a space made from the template, one line, once: "On Home, add a shortcut to each of your Domains or Areas in the Quick access callout: type @ and pick its page." With `notion.template_version` below `"0033"`, the callout still links the Example Domain: end the line with ", in place of the Example one."

Then the private copy ([private-copy.md](private-copy.md)).

# When the user asks for it

Nothing below is a step of setup, and nothing in setup brings it up.

## The minutes prompt

Notion AI writes each meeting's minutes with this prompt; the brain reads that shape (decisions 0055, 0067, 0079). For someone who records meetings with Notion Notetaker (AI Meeting Notes before). [Notion's help page](https://www.notion.com/help/ai-meeting-notes) asks for a Business or Enterprise plan, or a subscription bought in the phone app that includes Notion AI; whether Free and Plus have it isn't known, so never tell anyone to choose a plan for it. Without it, the brain's agent writes the minutes of a meeting that has a transcript (brain-ingest references/minutes.md).

**Where it runs** (`<product.path>/notion/pasting-the-minutes-prompt.md`, spec/capture-and-review.md §3.4): in the **Notion AI chat on the meeting page**, never from Notion AI's settings. The transcript stays on the page: in the meeting-notes block's Transcript when Notion recorded the meeting, or in the page body when it was pasted. The prompt is always followed by this line:

```text
Write the minutes on this page, below the transcript, and nothing else.
```

**A notetaker** (Granola, Fireflies or another) that writes meetings into Notion: tell the user to turn off its own export of tasks to the brain's Tasks database. The ingest creates a meeting's Tasks, once; a notetaker's tasks would come in twice (decision 0101 §5).

1. **Walk through.** When `TEMPLATE.md` says the Meetings template already carries the minutes prompt, skip to the check. Otherwise give the user the prompt's text (the `text` block of `<product.path>/notion/minutes-format.md`) in the chat, ready to copy, and say that they should keep it handy: it runs on each meeting page, as above. Don't wait here; the sample comes next.
2. **The sample.** Give the user the sample meeting below, exactly as written. Ask them to create a new page in **Meetings** titled `Setup check: delete me` and paste the sample into its body. Then they open the Notion AI chat on that page, paste the prompt followed by the line above, and send. Wait for "done". Never write the sample from the user's own material.
3. **Read the page** through the MCP and check its shape against the prompt you gave:
   - **The lean shape** (the prompt has a **For the brain** toggle): **In one line** (since 0.16.2 a heading with its sentence below; each section's heading has a divider under it, and a subject's prefixed lines are bullets with the prefix in bold: either layout passes); **Quick follow-ups**, each with a `q` id; **Tasks for the brain**, each with its item id; one block per subject with its `s` id; and the collapsed **For the brain** toggle holding each subject's `Selection:` line and the id → quote list.
   - **The shape before it** (no toggle): the Attendees and Projects lines; one `## [sN] <Subject>` section per subject, each with the line `Selection: Use in brain`; every item on a line of its own with its `[sN.iM]` id and a quote.
   - **Either shape:** the two subjects of the sample come out as two subjects; the owner's commitment is under Tasks (or Quick follow-ups), and the decision under Decisions (or as a `Decided:` line); every quote occurs word for word in the sample.
4. **The transcript is still on the page.** Every line of the sample is on the page word for word (spacing aside), outside the minutes and the For the brain toggle: in the body above the minutes, or in the meeting-notes block's Transcript. When the page has the minutes but not the sample, Notion AI replaced the transcript. That fails with `reason=transcript-missing`, whatever the shape. Say:

   > Notion AI replaced the transcript. Put it back on the page above the minutes: restore an earlier version from Notion's version history (••• at the top right), or paste the sample again. Keep the minutes. Next time, run the prompt in the Notion AI chat on the page and add: Write the minutes on this page, below the transcript, and nothing else.

   Add any shape problem from 3 to the same message.
5. **Pass** (the shape and the transcript): log `step=minutes-prompt result=done`, commit. **Fail:** log `result=failed` with `reason=transcript-missing` (4) or else `reason=shape-wrong`. A page with no minutes at all is `shape-wrong`. For `shape-wrong`, name what is missing ("no `Selection:` line under subject 2", "the quote in [s1.i2] isn't in the sample") and say the likely cause: the prompt was pasted only in part, or run outside the page's Notion AI chat. Either way, offer to check again once they've fixed it.
6. **Either way:** the test page is never set to Ready, so no catch-up reads it. Ask the user to delete it.

### The sample meeting

```text
Weekly sync, Harbor Lane renovation

Me: Morning both. Two things today: the kitchen layout and the schedule.
Robin: On the kitchen, the client signed off on the island layout yesterday afternoon.
Me: Great, then we go with the island layout and stop drafting the galley option.
Robin: Agreed, the galley option is dropped as of today.
Jamie: On the schedule, the tiler can only start on the fourteenth.
Me: I'll send the client the revised schedule by Friday.
Jamie: Fine, and I'll check whether the electrician can move earlier.
Me: Thanks, that's everything for this week.
```

It has two subjects (the kitchen layout, the schedule), one decision (the island layout, the galley option dropped), one commitment of the owner (the revised schedule by Friday) and one of someone else (Jamie's check with the electrician). The names are invented.

## Notion Brain Assistant

Notion Brain Assistant is the Notion AI agent the user chats with in Notion (Today, Check minutes, and the three buttons that message it: **Tidy capture**, **Write up**, **Refresh report**). **It and its buttons need Notion's Business or Enterprise plan.** It is a Custom Agent, and one the user owns runs on the credits included in their seat each month: there are none to buy. On Free or Plus, ask this session for the same skills by name ("prep my 3pm"). It is made in Notion on a computer. It answers questions on a phone, as seen on 2026-12-28 in one workspace; whether its buttons work there isn't known, so say no more than that.

**Duplicating the template doesn't give the user a configured Notion Brain Assistant** (decision 0103 §1): they create their own, give it access, replace the mentions and select it in the buttons, as the page **First things first** in their space lists. Never assume one came with the template, and never say it is ready before the checks below pass.

**Running a skill.** In Notion Brain Assistant's chat the user asks for a skill by its name ("Run Today"), or mentions the skill's page by its link, copied from this space's Skills database (••• → Copy link). A Custom Agent doesn't recognise a skill typed as a `/` command: never tell the user to type `/Today`. Never tell them to pick the page from the `@` picker either: it can offer another space's page of the same name, and a fresh duplicate's skills may not be indexed yet.

**The space's name.** Before the walk-through, read the title of the space's top page (Brain Data's topmost parent page: "Sentina PCS" in a fresh duplicate; "Ultimate Brain" or "Segundo Cerebro" in one from before 0.25.0) through the MCP, and search the workspace (read only) for other pages with that title and for other databases titled `Skills`, `Habilidades` or `Brain Assistant Skills`. Call that title `<top page>` below.
- Another page has the same title: "Your workspace has two pages called <top page>. Rename this one, for example to <top page> · Test, so you can tell them apart in Notion, then say done." Read the title again after "done". Nothing in the brain depends on it.
- Other Skills databases exist: say how many, and that the right one is the one under <top page>.

### Your own agent: create it, or keep the one you have

Ask once: "Does this space already have a Notion Brain Assistant you created (named Brain Assistant before 0.17.0), that answers in its chat?" Skip the question when an earlier `brain-assistant` line has `agent=` and a reason other than `assistant-missing`: the agent exists, so go straight to the checks.

- **No** (a fresh duplicate, or not sure): walk through the items below in order, **one at a time**, each message ending with what the user does next ("say done").
- **Yes:** keep that agent. **Never ask for a second one.** One still named Brain Assistant is the same agent: ask the user to rename it **Notion Brain Assistant** in its settings, and change nothing else about it. Go straight to the checks, and show an item below only when its check fails, as the repair.

The items are those of First things first. Their wording, and the Instructions to paste, come from the "Setup" and "Instructions" of `<product.path>/notion/brain-assistant.md`, their only source: read the file and give each item as its matching step says it, as text in the chat. What each item must make clear:

1. **The plan.** Business or Enterprise, as above; no question on credits. On Free or Plus, stop here and say that you do the same skills. On a `prerequisites` line from before 0.17.0 with `custom_agents=no`, keep the personal-Instructions path (below) that brain already has, and skip items 2, 3 and 6.
2. **Create the agent:** Agents → New Custom Agent, named **Notion Brain Assistant**, with no triggers.
3. **Tools and access:** "Add **Brain Data**, **How it works** and **Skills** under <top page>, and nothing else. In the picker each result shows the page it sits under; pick only those under <top page>, and if a result doesn't show it, paste the page's link instead." ("Brain Assistant Skills" in a space built before 0.14.0.) Say that a mention in the Instructions doesn't give the agent access: only Tools and access does. Then say, word for word: "The agent runs the skills of whichever Skills database is in its Tools and access, so keep exactly one there: the one under your top page."
4. **The Instructions:** the block of brain-assistant.md's "Instructions" to paste, and each `[@Brain Data]` and `[@How it works]` in it replaced with a mention of that page under <top page>.
5. **The mentions in the skills:** each page of **Skills** under <top page>; every mention of Brain Data or How it works must open the page under <top page>.
6. **The buttons:** **Tidy capture** (Inbox), **Write up** and **Refresh report** (Documents; each there with its module on). For each: open the database as a full page → ••• → Properties → the button, and in **Send message to** select their own Notion Brain Assistant. Keep the message as it is: its skill name, its "I confirm" and its **@This page**. Selecting the agent says who receives the message; @This page says which page it is about. One never replaces the other.

**Personal Instructions** (`custom_agents=no`, a `prerequisites` line from before 0.17.0 only): the same Instructions text in the user's personal Notion AI Instructions, and the skills as personal skills. Say once that the three buttons won't work on this plan: they message a Custom Agent. Nobody is given this path any more (it stays documented by hand in `<product.path>/notion/brain-assistant.md`).

### The checks

Run them in this order. Each that needs a write asks first; one yes covers the test task and every sample page ("To check it, I'll create a task and up to three sample pages in your space, read them back, and move them to the trash afterwards. OK?").

1. **The test task,** with Tasks on and its database mapped: create it through the MCP in `notion.tasks.database`, titled `Setup check: delete me`, Due today, Status `notion.tasks.new_task_status` when set. With Tasks off, create nothing.
2. **Today (the scope check).** "In Notion Brain Assistant's chat, ask **Run Today** (by name, not `/Today`). It should list **Setup check: delete me** from the Tasks database under <top page> › Brain Data, and nothing from outside <top page>. Paste or describe what it lists." It passes when the answer lists the test task (with Tasks on) and nothing from outside the brain's databases: no task, page or meeting from another space or elsewhere in the workspace. With Tasks off, it passes when nothing from outside the brain's databases comes back.
   - **The user has no agent to ask yet:** `assistant-missing`. Go back to item 2 above.
   - **Today read another space** (a task or meeting the brain's databases don't hold, or the test task missing while other tasks show): `assistant-reads-outside`. Name what came back that shouldn't have, and give the two fixes in this order: (a) **the run used another space's Today** (picked from the `@` picker): ask **Run Today** by name again, or mention the Today page by the link copied from the Skills database under <top page>; (b) **the agent's access reaches another space**: a Custom Agent, in Tools and access remove every Brain Data, How it works or Skills not under <top page>; personal Instructions, the instruction to work only with Brain Data is missing or was pasted in part, so paste the whole text again. Offer to check again.
3. **Close the test task** on a pass: set its Status to `notion.tasks.wont_do_status` (default `Won't Do`) through the MCP.
4. **The mentions in the skills** (you read them through the MCP). Read every page of the Skills database under <top page> and every page mention in it, in its Description property and in its body (a skill's text is in Description with an empty body, and Write minutes has the minutes prompt in its body; the earlier layout, with the text in the body, is accepted and never moved). It passes when each mention opens a page under <top page> (its parent chain reaches the top page). A mention that opens a page elsewhere, or one the MCP can't open (another person's space, such as the template author's), is `mentions-outside`: name the skill page and the mention's text, and say to replace it, where that page keeps its text, with a mention of the page of that name under <top page> (item 5).
5. **Access and Instructions** (the user's check: the API can't read a Custom Agent's settings). "Open Notion Brain Assistant's settings. Does Tools and access hold Brain Data, How it works and Skills under <top page>, and nothing else? And does every mention in its Instructions open the page under <top page> (hover or open it)?" A no shows item 3 or 4 again. A second Skills database in Tools and access is one only the user can see, and removes by hand: you can't read Tools and access, and Today (check 2) can pass with it there. With personal Instructions, ask only the Instructions part.
6. **The buttons** (Custom Agent only). One at a time, for each button that applies (the table below), with the yes above:
   1. Create its sample page through the MCP, with the exact title and body below.
   2. Ask: "Open the button's settings and check that **Send message to** names your own Notion Brain Assistant. Then click **<button>** on the page **<title>** and tell me when Notion Brain Assistant has answered."
   3. On the user's answer, read the page back through the MCP. It passes when it changed as the table says. Unchanged, or changed otherwise: `button-unbound`; give item 6 as the repair and offer to check again.
   4. Move the page to Notion's trash (`in_trash: true`) under the same yes. One that couldn't be trashed leaves the step unfinished with `samples-left` until it is gone; the user may delete it by hand.

   | Button | Applies when | The sample page | Passes when the page, read back, shows |
   |---|---|---|---|
   | **Tidy capture** | always | an Inbox row (`notion.databases.inbox`) titled `Setup check: Tidy capture (delete me)`, Kind Capture, Brain Status New, its body the Tidy capture sample below | a body that differs from the sample and still holds the name Sam Rivera, the number 1200 (`1,200` counts) and the date 3 March; Brain Status still New |
   | **Write up** | the Documents module is on | a Documents row titled `Setup check: Write up (delete me)`, Origin Promoted, its body the Write up sample below | a body that differs from the sample |
   | **Refresh report** | the Reports module is on | a Documents row titled `Setup check: Refresh report (delete me)`, Origin Report, its body the Refresh report sample below | one appended section headed `Proposed refresh · based on Notion`, and the text above it unchanged |

   A button that doesn't apply is `skip`. Nothing in the brain is made from a sample: nothing reads one except this check, and a catch-up never takes in an Inbox row that is still New (the Tidy capture sample stays New, and is trashed right after its read).
7. **Say what was checked and by whom.** What the user saw in Notion's interface (Today's list, the agent's settings, Send message to) is their check; what you read through the MCP (the mentions, the sample pages) is yours. Never say you verified through the API what only the user saw: "You checked that Tidy capture sends to your Notion Brain Assistant; I read the sample page and it was tidied."

### Recorded

Notion Brain Assistant is done only when Today (check 2), the mentions (check 4) and the user's check 5 pass, and every button that applies passed:

```sh
brain log setup - step=brain-assistant result=done agent=custom mentions=pass tidy_capture=pass write_up=pass refresh_report=skip --brain <brain> --json
```

Then commit. **With personal Instructions:** `agent=instructions`, the three buttons `skip`, done on checks 2, 4 and check 5's Instructions part. **Any other ending** is `result=failed` with the first failing reason (`assistant-missing`, `assistant-reads-outside`, `mentions-outside`, `button-unbound`, `samples-left`), the keys of the checks run so far (a check not run is left out; with `assistant-missing`, `agent` is left out too, since there is no agent yet), and one line with the concrete next step, such as "Next: in Tidy capture's settings, select your Notion Brain Assistant in Send message to, then say "check Notion Brain Assistant again"." Ticking First things first's last box records nothing: only this line does.

### The samples

Invented text, never the user's material. Write each body exactly as given, as blocks by the brain-sync skill's references/writes.md, "Writing a block".

Tidy capture:

```text
call sam rivera re the quote. he said 1200 is ok if we start before 3 march
also ask about the second room
```

Write up:

```text
A short guide to keeping meeting notes in one place.
```

Refresh report:

```text
## Where it stands
- The sample project is on track.

## Gaps
- None
```

## Your Notion token (spec/setup.md §17)

**When:** "set up my Notion token", at any time, and after a yes to the schedule. Setup never mentions it before.

Ask once: "Do you own your Notion workspace? If you do, the brain can read and update Notion itself, faster and without using your agent for it: one step in Notion, about five minutes, once. If you don't, or you'd rather not, everything works as it does now." When your Notion tools are the hosted connection's (not named `API-…`), end the question with: "In scheduled runs, your agent also needs that token to read files attached to your Notion pages. Without it, a row or meeting with an attached file waits, and the report says why."

- **No, or "not now":** say "Then your agent keeps reading and writing Notion for the brain, as it does now: only the workspace's owner can make the integration the brain would need." Log `step=notion-token result=declined reason=not-owner` (`reason=no` for "not now"), commit, and go on. Nothing more, ever: no setting, no warning, no second question.
- **Yes:** give the three steps, the same on macOS and Windows:
  1. In Notion's developer page, make one **internal integration** for this workspace, named for the brain ("My brain"), with read content, update content and insert content.
  2. Open the brain's **top page** (the page Brain Data is in: "Sentina PCS" in a fresh duplicate; "Ultimate Brain" or "Segundo Cerebro" in one from before 0.25.0), choose ••• › Connections, and add that integration. This shares every page under it, and nothing else.
  3. Copy the integration's **Internal Integration Secret**, then in a terminal of your own, not in this session, run `brain notion token set --brain <brain folder>` and paste it when asked.

  Wait for "done", then run `brain status`. `notion_token.state` `saved`: log `step=notion-token result=done`, commit, and say "Saved: the brain reads and updates Notion's properties with it from now on." Not saved: ask what the command said and give its fix (the top page not shared, a token that isn't Notion's); log nothing until it is saved or the user says no.
- **Your Notion tools are the local connection's** (named `API-…`): the owner already made a token for it. Offer once to move it: the user runs `brain notion token set` in their own terminal and pastes the same token. Then suggest the hosted connection for your own work (page bodies, templates, views), since Notion maintains it and the local one is no longer supported; removing the token from the local connection's configuration is the user's choice. A no: `declined reason=no`, and the local connection keeps working.

**Never** the token in the chat, the brain, a log line or the setup report, and never this question again to someone who said they aren't the owner.
