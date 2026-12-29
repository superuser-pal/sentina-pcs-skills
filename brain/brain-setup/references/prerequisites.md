# Step 1: ready

The install did this step: it put everything on the computer, made the brain and wrote the `prerequisites` line. This file is for a brain made another way (`brain init` by hand), for an install that lost a piece, and for a tool that is missing later. **Say nothing when nothing is missing.**

## What must be there

Check only what `open` names, all at once, and ask nothing:

| Item | Passes when | When it doesn't |
|---|---|---|
| Node, Git | `node --version` is 22.6 or later; `git --version` answers | "One piece is missing", below |
| MarkItDown, which reads PDF, Word and slides | `markitdown --version` answers | the same |
| `gh`, which makes the private copy | `gh --version` answers. Being signed in is not looked at here: that is step 4's | the same |
| A name on what the brain saves (`git_identity`) | `git config user.name` and `git config user.email` both answer in the brain folder | set them in **this brain only**, and ask nobody: the name of the computer's account, and `you@brain.example`, an address that receives no mail (`git config user.name "<name>"`, `git config user.email "you@brain.example"`). One that is there already is never changed |
| The check that keeps keys out of what the brain saves (`key_scan`) | the hook Git runs before a commit in the brain folder calls `brain secrets scan` | `brain upgrade --brain <brain>`, which puts it in. If it answers that the check isn't on, say why in its words, and add the line it gives to their own hook only after a yes. Until it is on, this step isn't done |

All of it there: log `step=prerequisites result=done`, commit `setup: ready`, and go on to the map in the same message.

## One piece is missing

First look for its launcher in the folder SKILL.md names: found there, it isn't missing. Otherwise say what it is for, in one message for all that is missing, and wait for the yes:

> One piece is missing on this computer: <tool>. It is what <what it does>. May I install it? It takes a few minutes.

- **The install script is on the computer** (`~/Library/Application Support/sentina-pcs/install.sh`, or `%LOCALAPPDATA%\sentina-pcs\install.ps1`): on the yes, run it in the background with `--tools-only` (`-ToolsOnly` on Windows), and say how far it is. It changes nothing that is already there.
- **It isn't:** run the command of the table below, only what is missing and in its order. One that asks for a password or opens a window is said before the yes.
- **It failed, or the user says no:** log `step=prerequisites result=failed reason=missing-prerequisite` (`markitdown-missing`, `gh-missing` for those two) and say what stays without it. Without MarkItDown or `gh`, the map still goes on: they are needed at step 5 and at step 4, and the piece is asked for again there.
- **Still not found by its name after the install:** use its full path. Not found that way either: "Close the app and open it again, open a new chat in this same folder, and say hello."

### Install commands

| Piece | macOS | Windows (PowerShell) | Another system |
|---|---|---|---|
| Node | `brew install node` | `winget install --id OpenJS.NodeJS.LTS -e` | https://nodejs.org |
| Git | `xcode-select --install` (Apple's window opens, and the download takes several minutes) | `winget install --id Git.Git -e` | https://git-scm.com/downloads |
| `gh` | `brew install gh` | `winget install --id GitHub.cli -e` | https://cli.github.com |
| Python | `brew install python` | `winget install --id Python.Python.3.12 -e` | https://www.python.org/downloads |
| `pipx` | `brew install pipx` | `py -m pip install --user pipx` | https://pipx.pypa.io |
| MarkItDown | `pipx install 'markitdown[pdf,docx,pptx,xlsx,xls,outlook]'`, then `pipx ensurepath` | `py -m pipx install "markitdown[pdf,docx,pptx,xlsx,xls,outlook]"`, then `py -m pipx ensurepath` | https://github.com/microsoft/markitdown |

Without `brew` on a Mac, or without `winget` on Windows, give the last column's page: never install Homebrew yourself.

## A line from an earlier version

A `prerequisites` line with `credits`, `meetings` or `notion_ai` keeps its answers, and this step is done. Nothing asks for them again, and no new line has them.
