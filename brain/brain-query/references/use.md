# Using an answer, and what came of it

For when the user wants to do something with an answer ("write the email with that", "put it in the agenda"), and for when they come back with how it went ("the client moved it to 15 May", "they said no").

## Write it with them

1. **Write it at once,** short, in the language of whoever will read it. Ask first only when you can't tell who it is for.
2. **Only what the brain holds and what they told you.** What you don't know (a name, an hour) is left out and named in one line under the draft, never made up. What the brain labels tentative, contested or a draft isn't stated as certain. Nothing from the brain that the reader shouldn't see: another client's matters, a private note, what is meant only for the user.
3. **In this chat, and nowhere else.** Don't save it in the brain or in Notion, and don't put it in their mail or calendar, not even as a draft there. **Never send anything,** even with an app that could and even when they ask: they send it.
4. Under it: "Here is your draft. I don't send anything: copy it, change what you like, and send it yourself. Is it good like this?"
5. **They change something:** give the whole text again. "Save it" is a Document (the ultimate-assistant skill's `references/where-things-go.md`, "Saving a plan").

## What came of it

They say how it went, that day or months later, with any answer or with none. Only what differs from the brain needs anything: when it went as it says, a word is enough.

1. **Find what the brain holds** (SKILL.md, steps 1 and 2). A value held as a fact, a line of a note, or a decision.
2. **Show both, and ask once:**

   ```text
   The final plan for Harbor Lane was due on 8 May (from Launch plan.docx).
   Now it is 15 May, because the client asked for it.
   Shall I change it? The old date stays in its history.
   ```

   A day with no month, or "next week": work out the date and show it. When two things could be meant, ask which. The reason goes in only if they gave one.
3. **A yes, or a message that already asked for the change** ("change it to 15 May"), writes it:
   - **Their words are the source:** an owner ruling, `"kind": "chat"`, `source_key` `agent:<agent>/<YYYY-MM-DD>-<slug>` (the ultimate-assistant skill's `references/ramble.md`, "The session's source").
   - **The change is a proposal,** in the shape of brain-ingest's `references/cli-inputs.md`, "The proposals batch": `update_fact` for a fact, with `from` the day it changed and no `before`; `replace_line` for a line of a note; a decision that no longer holds is superseded by a new one. Then `brain apply` with `"decided_by": "chat"` and their words in `note`, as brain-apply does.
   - Then `brain index`, `brain views`, `brain lint`, and commit. Publish as `settings.publish` says.
4. **Say it in one line:** "Changed: the final plan is due on 15 May. It was 8 May until today." Then name what still says the old value, if anything does (a task in Notion, another note), and offer to change it.
5. **A no** changes nothing.

Never change a value because an answer, a draft or a report says it: only because the user, or a source, does.

## In Spanish

- "Here is your draft" → «Aquí tienes tu borrador. Yo no envío nada: cópialo, cambia lo que quieras y envíalo tú. ¿Te sirve así?»
- "The final plan for Harbor Lane was due" →

  ```text
  El plan final de Harbor Lane era para el 8 de mayo (según Launch plan.docx).
  Ahora es para el 15 de mayo, porque lo pidió el cliente.
  ¿Lo cambio? La fecha de antes queda en su historial.
  ```

- "Changed: the final plan" → «Cambiado: el plan final es para el 15 de mayo. Hasta hoy era para el 8 de mayo.»
