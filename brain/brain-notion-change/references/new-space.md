# A new Space on request

"Make me a Space for my courses" («hazme un espacio para mis cursos»): one page of views of the databases the user already has, with its place in the menu. The design is docs/notion-space-design.md §5.2. The page is the user's: no check calls it drift. Never in a scheduled run.

It needs Notion's **hosted connection** (its tools are `notion-fetch`, `notion-create-pages`, `notion-create-view` and so on). Read [menu.md](menu.md) first: its three rules hold here, and the menu, its names and the box are there.

**In a Spanish space** (`notion.language` is `es`), the names here are the English ones: every view takes the space's own, from `names` in `brain sync properties` (for Tasks, the mapped ones), and the menu's from menu.md's table, since that command doesn't list Spaces.

## 1. Look, and write nothing

1. **What it is about.** Find it in the brain: an Area, a Project, a Domain, an Org or a person, and its page in Notion (`notion` in its note). Several fit: take the closest and say which.
2. **Which databases show it.** Those of `brain config get notion.databases` and `notion.tasks.database`, and one the user keeps when they name it or it is connected. Fetch each for its fields and options, never its rows. One to four views, each with a filter that the database can hold today.
3. **It needs a new database or a property** (a list of courses with their price, say): say which, make nothing, and stop. "Make me a database …" is a request of its own (brain-connect-notion).
4. **The menu.** Find Spaces as menu.md says. No page may have the new name yet: look at every row, hidden ones too. With a menu of links (§4), look at its links and at the pages under the top page. One there: propose another name.
5. **A page that isn't finished** (§6.1) with that name: say so, and offer to finish or undo it instead.

## 2. Propose, once and short

> **Courses**, in the menu under My pages, last.
> 1. **Projects**: those of Reading and courses not finished, by date
> 2. **Tasks**: the open ones of Reading and courses, by due date
>
> **By hand:** nothing. If Notion refuses to put the views beside the menu, they stay below it.
> **Undo:** say "undo the Space Courses". Only that page goes to the trash.
>
> Shall I make it?

- The section is My pages unless the user names another. Use the names the space has.
- One more line for a step by hand you know of already, such as the link in a menu of links (§4).
- **Nothing is written before the yes.** A changed proposal is shown again. The yes covers that page and nothing else.

## 3. Make it

1. **The page:** menu.md, "Add a Space", with its Section and its Order. Both, always: without them it falls outside the headings.
   **As soon as Notion gives its id, before anything else,** record it and commit (`notion: started the Space Courses`), so that it can be finished or undone whatever happens next:
   `brain log notion-space - --title "Courses" page=<the page's id> state=started`
2. **Each view,** in the proposal's order: `notion-create-view` with `parent_page_id` the new page, the database's `data_source_id`, its `name` and `type`, `show_data_source_title` `false`, and as `configure` the filter, the sort and two to four properties. A relation is filtered by the page's address:
   ```text
   FILTER "Area" = "<the Area's page>" AND "Status" IN ("Planned", "Active", "On Hold"); SORT BY "Dates" ASC; SHOW "Name", "Status", "Dates"
   ```
3. **Move them to the right.** They land at the end of the page. Fetch it, then one `notion-update-page` with `update_content` and **one** operation: its `old_str` runs from "Write here." to the last `<database …>` tag at the end, and its `new_str` is the same text with the tags, whole and in order, in place of "Write here." and none at the end. In two operations, Notion can apply one and leave the other, with a line in `warnings`.
4. **Read back.** The right column holds each view once, the left one its menu box as it was, and nothing is left at the end. Fetch each view: its filter and sort are the proposal's. `full_width` is `true`; else send `update_properties` with `full_width` `true`, once, and read it back. Still not: leave it, and give the step by hand: "Open ••• at the top right of the page and turn on **Full width**."

**Moving them is refused, or the read back is wrong:** don't try another way. Leave the views at the end of the page, or put them back there, each once, and keep the line in the right column. The page works, with its views below the menu. Say so, and give the step by hand: "Drag each view into the right column, by the ⋮⋮ on its left."

**A call gives no clear answer, or `warnings`:** fetch the page and send only what is missing. **When it was the page itself,** look where it goes. None with that name: send it again. One there, though it wasn't in §1: the user may have made it meanwhile, and nothing on it says who did. Show its link and ask: "Did you make this page yourself?" Only a clear no makes it yours: then record it and go on. Until then don't record it or write on it, and make no second one. It's theirs: propose another name.

**It stops halfway:** go on from what is there. If you can't, leave its line at `started` and tell the user which page it is, by its name and its link; what is on it and what is missing; and the two ways on: "finish the Space Courses" or "undo the Space Courses" («termina el espacio Cursos», «deshaz el espacio Cursos»). If Notion doesn't answer now, both work later, in another session too. The page was made but its line couldn't be written: say that no undo will find it, and that they can delete it in Notion.

**Finish it, in a later session:** find the page as §6.1 does, fetch it, and propose what is missing as §2 does. After the yes, go on from the first step that isn't done.

**When all of it is there, record it** and commit (`notion: the Space Courses`):
`brain log notion-space - --title "Courses" page=<the page's id> state=made`

**Report,** in a few lines: the page's link, its section, whether the views are beside the menu or below it, any step by hand, and how to undo it. Name the width only when it isn't full.

## 4. The space has no Spaces database

The user said no to it, or hasn't upgraded. The menu is a box of links, a synced block. In the proposal, the first line says "with a link in your menu". Then:

1. **The page** goes under the space's top page, with `full_width` `true` and one line: a mention of the top page. Record it at once, as §3.1 does, and read its width back, as §3.4 does: here nothing else sets it. The views go under it as step 2 makes them, and stay there. **No copy of the menu:** Notion removes every copy when there are more than 10 and the original goes.
2. **The link:** fetch a page that has the menu, then one `update_content` that adds `<mention url="<the new page>">Courses</mention>` after its last Space. Read it back: every link that was there still is.
3. **Refused:** put nothing else in the box. The step by hand: "In the menu, click at the end of the last Space, press Enter, type @Courses and choose the page."

## 5. Without the hosted connection

Write nothing, not even with the local connection's tools (`API-…`), which can't make a view. Say so, and offer both ways:
- **Connect it:** "connect the brain to Notion" (brain-connect-notion), then ask again.
- **By hand:** in the menu, **+ New page** under My pages; give it its name; in place of "Write here." type `/linked view`, choose the database, and set the filter you name. Give the views of the proposal, each with its filter. With a menu of links (§4), it is a new page under the top page, then its link.

## 6. Undo

"Undo the Space Courses" («deshaz el espacio Cursos»).

1. **Which page?** `brain log find notion-space --json`: the pages whose last line says `state=made` or `state=started`. The log doesn't show names, so fetch each one and take the one called Courses.
   - **Two with that name:** ask which one. Give for each its link, the day of its line, and whether it is finished.
   - **None with that name:** say so and name the ones there are; its name may have been changed. One already in the trash needs nothing.
   - **The user's page has no such line:** it wasn't made on request, so don't trash it. Offer to hide it (menu.md).
2. **Was it changed after?** Fetch the page. **Finished** (`made`): it was changed when its `page_last_edited_at` is later than that line's `at`, or it holds something this file doesn't put there. **Not finished** (`started`): its date says nothing, so treat it as changed. Only when the user has just chosen to undo it here, and the page as you fetched it now holds what your report named and nothing more, go on to 3. Something was added since: name it, and ask. **Changed:** write nothing. Say only what you know, and ask. Only a yes to that goes on.
   > The Space Courses was changed after it was made, on 14 January. On it I see a line, "Exam on 12 January", and two views, Projects and Tasks. Put it in the trash all the same?
   - Never say who changed it: a new Order, name or section, by you too, moves the same date. You see nothing but the menu and views: say that.
   - Name every view: you can't tell one added since from the first ones.
   - Not finished: say that in place of the date.
3. **Trash that page only.** `notion-delete-pages` with its id, first without `user_confirmed`: Notion lists what would go. The page, and at most its own views: send it again with `user_confirmed` `true`. Anything else in the list, such as a page inside it: ask, as for a changed one.
4. **A menu of links:** take out its one line, if it has one, and read the others back.
5. **Record it** and commit: `brain log notion-space - --title "Courses" page=<id> state=undone`. Say that nothing the views showed has changed, and that the page can be restored from Notion's trash.

## Later changes

Adding a view to the page, or changing one, is not part of this yet: the user does it in Notion, and the page is theirs to change. Its name, section and place are menu.md's.
