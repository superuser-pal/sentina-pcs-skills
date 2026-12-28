# Notice

sentina-pcs-skills holds the agent skills of Sentina PCS: the `brain-*` skills and `ultimate-assistant`, which each brain pins. It began as a copy of [mattpocock/skills](https://github.com/mattpocock/skills) by Matt Pocock, and keeps its full Git history, under the MIT licence in [LICENSE](LICENSE). The commit of his repository last merged is recorded in [upstream.json](upstream.json). It is not affiliated with or endorsed by him.

His general skills left this repository in December 2026 (Sentina PCS decision 0188). They are in his repository, where he maintains them, and in this one's history.

## What each path is

Everything listed here is local to this repository, not Matt Pocock's:

| Path | What it is |
|---|---|
| `brain/` | The operational skills, released as snapshots (tags `brain-v<version>`) |
| `tools/` | Build, check and release tooling, with its tests |
| `schemas/` | A copy of Sentina PCS's `spec/schemas/skills-snapshot.schema.json` |
| `.github/` | This repository's workflows and PR template |
| `NOTICE.md`, `BRAIN-SKILLS.md`, `upstream.json`, `snapshot.config.json`, `.gitattributes` | This file, how the operational skills are written and released ([BRAIN-SKILLS.md](BRAIN-SKILLS.md)), the commit of Matt Pocock's repository last merged, the next snapshot's CLI range and linked-repo skills, and byte-exact checkouts |
| `README.md`, `CONTRIBUTING.md` | This repository's own (Sentina PCS decision 0095): what the repository is, how the skills tie to the product, and where reports go |
| The last paragraph of `LICENSE` | The licence line for the paths above. The rest of `LICENSE` is Matt Pocock's, verbatim |
| `third-party/humanizer/` | humanizer, a general skill copied unchanged from [blader/humanizer](https://github.com/blader/humanizer) under the MIT licence (Copyright (c) 2025 Siqi Chen), kept verbatim in its folder's `LICENSE`. Its `ORIGIN.md` records the upstream commit and the files copied; only `ORIGIN.md` is local |

A third-party skill carries its origin and licence in its own folder, and is listed in this table when it's added.

## Brain skills that follow a skill of Matt Pocock's

Written for the brain by the Sentina PCS contributors, from his skill of the same purpose, read at the commit in [upstream.json](upstream.json). The paths on the right are in [his repository](https://github.com/mattpocock/skills):

| Brain skill | Follows |
|---|---|
| `brain/brain-grilling/` | `skills/productivity/grilling` and `skills/productivity/grill-me` |
| `brain/brain-to-questionnaire/` | `skills/productivity/to-questionnaire` |
| `brain/brain-research/` | `skills/engineering/research` |
| `brain/brain-wait-what/` | `skills/productivity/wait-what` |

## How changes arrive

- **Pull requests only.** Every PR to `main` declares its brain impact in its body (`Brain impact: none`, `compatible` or `coordinated`, with a `Product:` link to the Sentina PCS issue or PR for `coordinated`). CI enforces it. `main` accepts merge commits only.
- **Snapshot releases:** a product release pushes the tag `brain-v<version>` and publishes `sentina-pcs-skills-<version>.tar.gz` (`ultimate-brain-skills-<version>.tar.gz` up to 1.20.0, this repository's name until then). Its notes give the snapshot's integrity, the tarball's SHA-256 and the CLI range. Released tags are never moved or deleted; a fix is a new version. To check a release, run `node tools/verify-release.mjs --tag <tag> --repo <owner>/sentina-pcs-skills`. It rebuilds the tag and compares the result with the release.
