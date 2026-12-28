# Sentina PCS skills

The agent skills behind [Sentina PCS](https://github.com/superuser-pal/ultimate-brain), published by Sentina.

Sentina PCS is your personal context system. It keeps what you know in your brain: Markdown notes in a Git repository on your computer. A coding agent (Claude Code or Codex) keeps it up to date, and you review and navigate it in Notion. Nothing your brain knows changes without your approval.

The `brain` command does the exact work: it reads and writes notes, checks them, and decides what may be used in an answer. The skills in this repository tell your agent **when and how to use that command**: how to ingest a meeting, how to answer with citations, how to run setup. The command without the skills is a toolbox; the skills are the working method.

## You don't install anything from here

**Setting up a brain? You don't need to clone this repository.** Start from [Sentina PCS's own page](https://github.com/superuser-pal/ultimate-brain#readme). The `sentina-pcs` package ships a released copy of these skills and writes them into your brain folder, for Claude Code and for Codex. `brain upgrade` brings a newer copy when you update the package.

## The skills

| Skill | For example, you say | What it does |
|---|---|---|
| brain-setup | "set up my brain" | Guides the first setup, in order, and picks up where you stopped |
| brain-connect-notion | "connect my Notion" | Connects the brain to your Notion space and checks its databases |
| brain-catch-up | "catch up" | Does everything that is waiting in one run: your Notion edits, decided reviews, new meetings, the Inbox, the drop folder |
| brain-ingest | "ingest this" | Takes in reviewed minutes, documents, web pages, emails and notes, and proposes what to learn from them |
| brain-apply | "apply my reviews" | Applies what you approved, rejected or asked to fix |
| brain-sync | "sync with Notion" | Syncs the brain and your Notion space in both directions |
| brain-query | any question | Answers from your brain with citations, and says so when it doesn't know |
| brain-reflect | "tidy my brain" | Finds contradictions, stale facts, duplicates and missing notes, and proposes fixes |
| brain-weekly-review | "weekly review" | Writes one short weekly report with the decisions that need you |
| ultimate-assistant | "review my work" | Reviews your Areas, Projects and Tasks and recommends changes |
| brain-grilling | "grill me on the Atlas launch" | Tests a plan or a decision with you. It reads your notes first and asks only what they don't answer |
| brain-to-questionnaire | "what do I need to ask Marta?" | Writes the questions for someone else, from what your notes leave open |
| brain-research | "research this" | Looks for the answer outside your brain. What it finds waits in your Inbox with its sources |
| brain-wait-what | "wait, what?" | Explains the last thing again, simpler |
| brain-repos | "link this repo" | Links another Git repository to the brain, and shows, changes or removes a link |
| brain-workflow | "track this work" | Tracks the work in a folder, on its own or connected to Notion as a Factory |
| brain-workflow-adopt | "adopt this project" | Takes an existing project's plans and tasks into a connected workflow |
| brain-notion-change | "change my Notion space" | Changes the structure of your Notion space the safe way |
| brain-howto | "how do I…" | Explains how your brain works, from the user guide |

A repository you link to your brain gets three of them (brain-query, brain-workflow and brain-workflow-adopt), so your agent can ask the brain from there.

## Versions

Each release is a tag `brain-v<version>` and a GitHub release holding one snapshot of `brain/`. **Read the skills at the newest one,** in [Releases](https://github.com/superuser-pal/ultimate-brain-skills/releases): a release doesn't change `main`, so the [`brain/`](brain/) here can be older and lack some of the skills above. A snapshot names the range of program versions it works with, and the package refuses one outside it. Your brain records the version it runs in `skills.lock.json`. How the skills are written and released: [BRAIN-SKILLS.md](BRAIN-SKILLS.md).

## Where this repository comes from

It began as a copy of [mattpocock/skills](https://github.com/mattpocock/skills), Matt Pocock's general engineering and productivity skills, and its history holds them. In December 2026 they left this repository: he maintains them in his, so install them [from there](https://github.com/mattpocock/skills). Four of the brain's skills follow one of his: brain-grilling, brain-to-questionnaire, brain-research and brain-wait-what. One general skill by another author stays, in [`third-party/`](third-party/humanizer/ORIGIN.md); a brain doesn't install it.

## Something is wrong, or you have a question

Open an issue on the [Sentina PCS repository](https://github.com/superuser-pal/ultimate-brain/issues/new/choose). Issues are public, so paste no notes, client names, Notion links or tokens. For a security problem, see its [SECURITY.md](https://github.com/superuser-pal/ultimate-brain/blob/main/SECURITY.md). More in [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits and licence

MIT, see [LICENSE](LICENSE). This repository is derived from [mattpocock/skills](https://github.com/mattpocock/skills) by Matt Pocock, with its full history, and is not affiliated with or endorsed by him. [NOTICE.md](NOTICE.md) names the skill of his that each of the four follows, and credits the third-party skill this repository carries.
