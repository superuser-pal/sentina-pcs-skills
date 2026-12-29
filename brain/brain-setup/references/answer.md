# Step 6: an answer you use

Setup ends when an answer from their brain has gone into something they really do this week. Being shown an answer isn't that.

**Coming back with an answer that wasn't used yet** (the latest `answer` line has `reason=answer-not-used` and no `asked=yes`, or `setup.first_value.answer` is `pass` with no `answer` line): don't ask for a question. Log `step=answer result=failed reason=answer-not-used cited=pass asked=yes`, commit, then ask: "Did you get to use the answer about <project>?" The project is in `setup.brought`'s notes; the question itself is recorded nowhere.
- **Yes:** log it with `used=said` (part 4) and end.
- **Not yet:** "Shall I write it for you now, as an email or a message?" A yes: ask what it is about, and go to part 2. A no: leave it there, and log nothing again.

**With `asked=yes`,** never ask that again, in any chat: the next step is a new question, part 1. If they say by themselves that they used the answer, log it with `used=said` (part 4) and end.

## 1. The question

```text
What do you need to know about <project> this week? Ask me as you'd ask someone who has read all of it. For example:
1. When does the client need the final plan?
2. What is still open about the kitchen?
```

- **The examples** are two or three questions that what they brought really answers: look for each answer first. Never one you can't answer.
- **Answer with the brain-query skill:** the answer first, in one or two sentences, then where it comes from, by the name of their file and its own words, not a path or an id:

  ```text
  The client needs the final plan by 8 May.
  It's in Launch plan.docx: "Final plan to the client by 8 May."
  ```

- Then one question, which is also their judgment of the answer:

  > If that's right, let's use it now. Is it for an email, a message or an agenda, or will you use it yourself?

- **It's wrong:** ask what is right, and correct it as brain-query's `references/use.md` says, "What came of it". Then ask again.
- **It isn't what they needed, or the brain can't answer:** say so plainly, and offer one more question or one more file. Never make an answer up. They stop there: log `step=answer result=failed reason=no-cited-answer`, commit, and say "We stop here. What you brought is saved. Come back any day with another question."

## 2. The draft

By brain-query's [references/use.md](../../brain-query/references/use.md), "Write it with them": in this chat only, and never sent. **It counts as used** when they say that it's good, or that they'll send it. Silence, or "later", isn't that.

## 3. "I'll use it myself"

- **They have used it,** or are using it now: it counts, as `used=said`.
- **They will, later:** log `step=answer result=failed reason=answer-not-used cited=pass`, commit, and say "Good. Use it, then come back and tell me how it went." Setup isn't finished yet, and no schedule or report is offered.

## 4. Check quietly, then log

Before the line, look at three things yourself. **Ask nothing, and write or publish nothing for them.**

| Key | Look at | `fail` when |
|---|---|---|
| `tasks` | the tasks made from what they brought (read Tasks in Notion, filtered on the project), against their source | one is someone else's, or has another project or date |
| `report` | whether a report on the project could be made: `brain query --read` returns each thing they approved, and it can be cited | one isn't found |
| `organised` | the notes written since the map, under their Area and Project, and the people | one is in the wrong place, or a person is there twice |

`pass`, `fail`, or `unsuitable` when there is nothing to look at; `tasks` is `skip` with Tasks off. One you couldn't look at is left out of the line, and never said to be fine.

Log `step=answer result=done cited=pass used=<draft|said> tasks=<…> report=<…> organised=<…>`, commit `setup: an answer used`, and go to [the-end.md](the-end.md) in the same message. A `fail` never holds it up: it is one line there, with its fix.
