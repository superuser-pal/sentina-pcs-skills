import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { delimiter, join } from "node:path";
import { test } from "node:test";

import { ROOT } from "../lib/cli.mjs";
import { gitOk } from "../lib/git.mjs";
import { rebuildReleased } from "../lib/release.mjs";
import { serialise } from "../lib/snapshot.mjs";
import { commit, env, forkFiles, initRepo, run, tempDir, write } from "./helpers.mjs";

const HERE = "https://github.com/owner/ultimate-brain-skills";
const SOURCE = "e".repeat(40);
const tagged = (repo, tag, message) => run(repo, message === undefined ? ["tag", tag] : ["tag", "-a", tag, "-m", message]);

test("brain-v1.20.0, a release the product built, is rebuilt byte for byte from its tag", () => {
  const released = readFileSync(join(import.meta.dirname, "fixtures", "released", "brain-v1.20.0.json"), "utf8");
  assert.ok(gitOk(ROOT, ["rev-parse", "--verify", "--quiet", "refs/tags/brain-v1.20.0"]), "this test reads the tag: git fetch --tags origin");
  const { source } = JSON.parse(released);
  assert.equal(source.repository, "https://github.com/superuser-pal/ultimate-brain");
  for (const name of ["ultimate-brain-skills", "sentina-pcs-skills"]) {
    const rebuilt = rebuildReleased({ repo: ROOT, tag: "brain-v1.20.0", named: source, address: `https://github.com/superuser-pal/${name}` });
    assert.equal(serialise(rebuilt.manifest), released, name);
  }
});

test("a rebuild names the product only for a product's tag, its own commit and this owner's repository", (t) => {
  const repo = initRepo(join(tempDir(t), "fork"));
  const sha = commit(repo, forkFiles(), "fork");
  tagged(repo, "brain-v1.1.0", `sentina-pcs 0.25.0: the skills of ${SOURCE}`);
  tagged(repo, "brain-v1.0.0", "CC-1: the first skills");
  tagged(repo, "brain-v0.9.0");
  const sourceOf = (tag, named) => rebuildReleased({ repo, tag, named, address: HERE }).manifest.source;
  const own = { repository: HERE, commit: sha };

  for (const name of ["ultimate-brain", "sentina-pcs"]) {
    const product = { repository: `https://github.com/owner/${name}`, commit: SOURCE };
    assert.deepEqual(sourceOf("brain-v1.1.0", product), product);
    assert.deepEqual(sourceOf("brain-v1.1.0", { ...product, commit: "f".repeat(40) }), product, "the commit is the tag's, never the manifest's");
    for (const tag of ["brain-v1.0.0", "brain-v0.9.0"]) assert.deepEqual(sourceOf(tag, product), own, `${tag} isn't the product's`);
  }
  for (const other of [undefined, { repository: "https://github.com/someone/sentina-pcs", commit: SOURCE }, { repository: "https://github.com/owner/other", commit: SOURCE }]) {
    assert.deepEqual(sourceOf("brain-v1.1.0", other), own);
  }
  assert.deepEqual(sourceOf("brain-v1.0.0", own), own);
});

test("a tarball with no snapshot.json is reported as an invalid snapshot, before anything is rebuilt", (t) => {
  const work = tempDir(t);
  write(work, { "content/LICENSE": "MIT\n", "bin/gh": '#!/bin/sh\nwhile [ "$1" != "--dir" ]; do shift; done\nmkdir -p "$2" && cp "$TARBALL" "$2/"\n' });
  const tarball = join(work, "ultimate-brain-skills-1.20.0.tar.gz");
  execFileSync("tar", ["-czf", tarball, "-C", join(work, "content"), "LICENSE"]);
  execFileSync("chmod", ["+x", join(work, "bin", "gh")]);
  const { status, stderr } = spawnSync(process.execPath, [join(ROOT, "tools", "verify-release.mjs"), "--tag", "brain-v1.20.0", "--repo", "owner/ultimate-brain-skills"], {
    encoding: "utf8", env: { ...env, PATH: `${join(work, "bin")}${delimiter}${process.env.PATH}`, TARBALL: tarball },
  });
  assert.deepEqual([status, stderr], [1, "error: released snapshot is invalid: manifest-missing\n"]);
});
