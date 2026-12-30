# The menu of the space: the database Spaces

From 0.25.0 the menu can be a small database, **Spaces**: each row **is** a Space, the page itself. The design is docs/notion-space-design.md §3.21 and §5.1. It is optional, and the brain never reads it. Everything here is a write in Notion: one yes for what the user asked, named in one line, then the write, then a read back. Never in a scheduled run.

It needs Notion's **hosted connection** (its tools are `notion-fetch`, `notion-create-pages`, `notion-update-page`, `notion-create-view` and so on). Without it, write nothing: say that the menu can be changed in Notion, by the user, and give the step by hand.

## Three rules

1. **Never delete a row, a Space or the database.** The row is the page, and the database holds them all. Hide instead. Asked to delete one, say that, and offer to hide it; the user deletes it in Notion if they still want to. The one exception is undoing a Space you made on request, by the steps of [new-space.md](new-space.md), "Undo".
2. **Never confirm a call that would delete content.** When Notion answers "This operation would delete … child page(s), database(s)", stop: never send `allow_deleting_content` or `erase_content`. Read the page again and send the whole text, with every tag it had.
3. **Always read back.** Moving a view into a box is not documented by Notion, so it may stop working on any day.

## Find it

The database is titled **Spaces** (**Espacios** in Spanish) and sits under the space's top page, outside Brain Data, with the properties below. Take it from the view in the menu box of the top page (its `data-source-url`), else from the System callout or page; never from a search of the workspace alone, where another database may have the name. A database called Spaces without two of Section, Order and Hidden is the user's own. **None there:** the space keeps its earlier menu, a box of links. Say so; migration 0035 offers this one.

| | English | Spanish |
|---|---|---|
| The database | Spaces | Espacios |
| Properties | Name · Section · Order · Hidden | Nombre · Sección · Orden · Oculto |
| Sections | Work · Brain · My pages | Trabajo · Cerebro · Mis páginas |
| The menu's view | Menu | Menú |
| The template, and the line in it | New Space · Write here. | Espacio nuevo · Escribe aquí. |

**In a Spanish space** (`notion.language` is `es`), the calls below give the English names: every query and write takes the ones of the Spanish column, the view, the template and the text to write over included. `names` in `brain sync properties` doesn't hold them, since Spaces has no id in the brain. In either language, use the names the space has, read from the data source: the user may have renamed a section or added one.

## Say what is there

Query the data source, hidden rows too, and list them by section, then by Order. Name the hidden ones apart, and those with no section or no Order.

## Order a Space

- `Order` is a number within the section, lowest first. Between two neighbours, take a number between theirs. At the end, the last one's plus 10. None left between: number that section again 10, 20, 30 …, in the same yes.
- To another section: write `Section` and `Order` together.
- **A page with no Order** (one the user made with + New page) comes last in its section. When you change the menu anyway, or are asked to tidy it, name those pages and offer them the end of their section, in the same yes. A page with no section shows outside the sections: ask which one it goes in.

**Undo:** the numbers and the section read before.

## Hide a Space, or show it again

`Hidden` to `__YES__` or `__NO__`. Nothing else changes, so it comes back to its place. It hides the page from the menu only: it stays in Notion, and links to it still open it.

## Add a section

Read the options of `Section`, then send them all with the new one added (`ALTER COLUMN "Section" SET SELECT(…)`): an option left out is removed, and its pages lose their section. Read back that every page kept its section. Then look where its heading shows in the menu, and set `GROUP BY … ORDER …` in each page's view only if the user wants it elsewhere.

## Add a Space

A Space made on request goes in **My pages** (Mis páginas), unless the user names another section.

1. **Fetch the database** for its data source and its default template (`default_page_template`).
2. **Make the page** in the data source with `notion-create-pages`: `template_id` that template, and its Name, Section and Order (the end of its section). Give the icon if one was agreed.
3. **Wait for the template.** Its content arrives a moment later: fetch the page until its two columns are there.
4. **Read back:** the page is in Spaces; its left column has a callout with the link to the top page and a `<database …>` tag whose `data-source-url` is Spaces; its right column has the line to write over. Then query that view: the new page is in it, in its place.

**No default template, or one without a box:** make the page without `template_id`, with this content, then build its box as below:

```text
<columns>
<column ratio="25">
MENU
</column>
<column ratio="75">
Write here.
</column>
</columns>
```

**What the page shows** goes in the right column, in place of "Write here.". A view of another database gets there as the menu's does: made on the page, then moved.

## Build the menu box on a page

For a page of the menu with no box. Each page has **its own plain callout with its own view**: never a synced block, and never a copy of another page's.

1. **Fetch the page** and keep its text. A box is there already when a callout in its left column holds a view of Spaces: change nothing.
2. **Make the view on the page** with `notion-create-view`: `parent_page_id` the page, `data_source_id` Spaces, `type` `gallery`, `name` "Menu", `show_data_source_title` `false`, and as `configure`, with the sections in the order the space has them:
   ```text
   FILTER "Hidden" != TRUE; SORT BY "Order" ASC; GROUP BY "Section" HIDE EMPTY ORDER "Work", "Brain", "My pages"; CARD SIZE small; CARD LAYOUT compact; SHOW "Name"
   ```
   It lands at the end of the page. Making it straight in a callout or a column is refused.
3. **Move it into the box.** Fetch the page again, then one `notion-update-page` with `update_content` that takes the view's `<database …>` tag from the end and puts the same tag, whole, inside the callout, where the menu goes:
   ```text
   <callout icon="🧭" color="gray_bg">
   <mention url="<the top page>">Sentina PCS</mention>

   ---

   <database url="<the view's>" data-source-url="<Spaces>" inline="true"></database>
   </callout>
   ```
   - The page as `notion-fetch` gives it is the form to follow: copy its tags, never write one from memory.
   - The left column starts with a **Home** button: leave out the link and the divider, and put the callout right below the button.
   - On the top page itself: leave them out too.
   - Everything else on the page goes back as it was.
4. **Read back:** the callout is in the left column with the tag inside, the tag is nowhere else, and the view's own fetch still says gallery, Hidden, Order and Section. Every other block and view of the page is as before.

**It is refused, or the read back is wrong:** put the page's text back as step 1 kept it, except that the view may stay at the end of the page, and give the user the step by hand: "Drag the view Menu from the end of the page into the gray box on the left." Say that nobody has tried that step yet, if they ask. The page works without a box.

## Change every box

The rows are shared; the box isn't. A change to the link, the filter, the grouping or the cards is made page by page: list the pages first (every row, hidden ones too, the top page and the template), one yes for all, then `notion-update-view` on each, and read each back. Say at the end which pages were done, and which weren't.

## By hand only

- **The default template:** the database → the arrow beside **New** → ••• beside the template → **Set as default** → for every view.
- **The Home button:** `/button`, name it Home, **Open page**, the top page.
- **No picture on the cards:** the view's settings → **Layout** → **Card preview**.
