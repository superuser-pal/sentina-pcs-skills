# The setup report

Whenever the user asks "show my setup report", and once setup is finished, write the report and show it **whole**. After the end of setup, introduce it: "One favour, if you like. This is a short report of how setup went: only counts and codes, no names and none of your words." Then ask: "Shall I send this report to the people who make Sentina PCS, to help them improve setup? It becomes a public page on GitHub, under your GitHub name. Nothing else is sent." It is filed **only after a yes**. There is no telemetry: nothing is sent any other way.

## What it holds

Counts and codes only, from the `setup` log lines, `brain status` and your own name as the agent:

```text
Sentina PCS setup report
CLI 0.25.0 · skills ultimate-brain-skills 1.21.0 · agent Claude Code · platform darwin
modules: orgs, documents, reports, tasks
Time: 52 min (first setup line to the last)
1 ready: done
2 your map: done (told, pasted · areas 2 · projects 2 · domains 0)
3 your map in Notion: failed once (notion-unreachable), then done (template 0035)
4 your private copy: done
5 one project: done (taken 3 · left out 4 · unsure 1)
6 an answer you use: done (cited pass · used draft)
schedule: weekly review Mon 08:00 · catch-up 07:30 · Claude Code
```

- **Header:** the title, which is `Ultimate Brain setup report` in a report from before 0.25.0 (send that one as it is), the CLI version (`brain --version`), the skills snapshot's name and version (`skills` in `brain status`), the agent (Claude Code or Codex), the platform (`node -p process.platform`), then the modules that are on.
- **Time:** from the first `setup` line to the last, in minutes (hours and minutes above 90).
- **One line per step,** by its place in `setup.steps`, from all the lines of its parts in order, the latest deciding its state: `done`, `failed (<reason>)`, `failed <n> times (<reason>, <reason>), then done`, or `not reached`. An `answer` line with `asked=yes` isn't one more failure. In brackets, only what the example shows, from the latest line's keys. `unknown` when `template_version` is `null`.
- **The schedule** has a line only once it was asked: `off` when declined, else the kept slots and the agent, never the model's name.
- **An earlier version's lines** go under the step they are read as: `settings` under 4 when it failed on the backup, else under 2; `identities` and `seeding` under 2 (`seeding`'s `documents` above 0 also under 5); `notion-mcp` and `connect` under 3; `first-value` under 6, with its attempts and its checks. The step of such a line is `done` when `steps` says so.
- Asked before setup is finished, the steps not reached say so, and the Time line counts up to now.

**Never in the report:** a person, org, project, area or document name, a path, a Notion id or URL, an email, the user's words, or an error message as printed (only its code). **Before showing it,** pass the text to `brain problem-report --check -` on standard input. `REPORT_NOT_SAFE`: show nothing for sending. Name the lines and kinds in `details` ("line 4: an email"), never their text.

## Filing it, after a yes

The product repository is the one named by the `repository` field of `<product.path>/package.json` (a string, or an object with a `url`; take its GitHub `owner/name`).

- **`settings.gh` `on`:** `gh issue create --repo <owner/name> --title "Setup report: <CLI version>, <agent>" --body-file <a temporary file holding the report>`. Give the user the issue's link. A failure (no network, no access): give the text and the link below instead.
- **`gh` off, or no `repository` field:** give the text, ready to copy, and the new-issue link `https://github.com/<owner/name>/issues/new?title=Setup%20report` (with no `repository` field, only the text, and say the report can be sent to whoever invited them).
- **No:** nothing is sent.

**The answer** is kept once setup is finished, and only then: `step=finished result=done report=sent` or `report=declined`, commit `setup: report`. `setup.report` set means that it was answered: never offer it again. A report shown before that writes no line.

## Reason codes

The `reason=` of a `result=failed` line:

| Code | When |
|---|---|
| `missing-prerequisite` | Node or Git is missing (step 1) |
| `markitdown-missing` | `markitdown --version` fails (step 1; decision 0097) |
| `schedule-unsupported` | the schedule on Windows, on a `result=declined` line, written from 0.15.2 to 0.16.x only (decision 0097); from 0.17.0 Windows is offered the schedule |
| `schedule-not-loaded` | the schedule: the scheduler refused the entry (`SCHEDULE_NOT_LOADED`; 0.17.0) |
| `gh-missing` | `gh` is not installed: `gh --version` fails (step 1) |
| `gh-signed-out` | `gh` is not signed in to github.com: `gh auth status --hostname github.com` fails (step 4) |
| `notion-ai-missing` | before 0.17.0 only: the plan had no Notion AI and the user didn't choose the path without it (step 1). From 0.17.0 no answer stops setup, so no new line has it |
| `notion-unreachable` | no Notion tools in the session, or the MCP call failed |
| `brain-data-not-found` | the search found no Brain Data page |
| `database-missing` | a database of Core or of a module on is still missing after connect |
| `examples-left` | the template's `Example · ` rows were not removed: the user declined, or a write failed |
| `shape-wrong` | the minutes check found the shape wrong |
| `transcript-missing` | the minutes check found the minutes but not the sample's transcript on the page |
| `assistant-reads-outside` | Today returned something from outside the brain's databases (another space, or elsewhere in the workspace) |
| `assistant-missing` | the user has no Notion Brain Assistant of their own to ask yet |
| `mentions-outside` | a mention in a Skills page opens a page outside the user's space, or one the MCP can't open |
| `button-unbound` | a button's sample page didn't change as its check expects |
| `samples-left` | a button check's sample page couldn't be moved to the trash |
| `remote-failed` | the private copy couldn't be made, or `gh` can't read it (another host, no access) |
| `remote-public` | anyone can open the copy on GitHub (step 4) |
| `push-failed` | a push failed |
| `first-value-unresolved` | before 0.25.0 only: a first-value check didn't pass |
| `no-cited-answer` | the material couldn't give a useful answer, and the user stopped there (step 6) |
| `answer-not-used` | the answer is cited, and wasn't used yet (step 6) |
| `folder-protected` | the brain is in a folder macOS protects, so no schedule is installed |
| `user-stopped` | the user stopped during a check that had started (a test page made, a test task created) |
| a CLI error code | a `brain` command failed (its `error.code`, such as `INPUT_INVALID`) |
