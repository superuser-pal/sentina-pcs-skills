# How the brain skills are written and released

The skills of Sentina PCS are written in the [Sentina PCS repository](https://github.com/superuser-pal/ultimate-brain), in its `brain/<name>/` folders, together with the program they use (its decision 0168). This repository holds the copy each release publishes.

- **A change to a skill** is a pull request there, not here. Findings are filed there too.
- **A release:** the product's release pushes an annotated tag `brain-v<version>`. It points to this repository's `main` plus the product's `brain/`, `snapshot.config.json`, `LICENSE` and `NOTICE.md` (its spec/skills-delivery.md §10.7). The product creates the GitHub release, and the workflow here only checks its notes and its tarball against a rebuild of the tag. A released tag is never moved or deleted, so a fix is a new version.
- **`main`** isn't moved by a release, so its `brain/` can be older than the newest tag.
- **How it reaches a brain:** the `sentina-pcs` package ships the same copy, and each brain takes it at its next `brain upgrade`.
- **A pull request here** changes the tools, the checks or these pages. It passes the checks (`skills`, `names`, `snapshot`, `impact`, `leak`) and declares its brain impact in its body. `main` accepts merge commits only.
