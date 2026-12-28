import assert from "node:assert/strict";
import { join } from "node:path";
import { test } from "node:test";

import { addressReleasedUnder, assetIn } from "../lib/addresses.mjs";
import { snapshotDifference } from "../lib/release.mjs";
import { buildSnapshot, writeSnapshot } from "../lib/snapshot.mjs";
import { commit, forkFiles, initRepo, tempDir } from "./helpers.mjs";

const OLD = "https://github.com/owner/ultimate-brain-skills";
const NEW = "https://github.com/owner/sentina-pcs-skills";

test("a release's tarball is found under the repository's old name and its new one, for its own version only", () => {
  assert.equal(assetIn(["ultimate-brain-skills-1.21.0.tar.gz"], "1.21.0"), "ultimate-brain-skills-1.21.0.tar.gz");
  assert.equal(assetIn(["notes.txt", "sentina-pcs-skills-1.21.0.tar.gz"], "1.21.0"), "sentina-pcs-skills-1.21.0.tar.gz");
  assert.equal(assetIn(["sentina-pcs-skills-1.20.0.tar.gz", "sentina-pcs-1.21.0.tar.gz"], "1.21.0"), null);
  for (const name of ["old-ultimate-brain-skills-1.21.0.tar.gz", "my-sentina-pcs-skills-1.21.0.tar.gz", "sentina-pcs-skills-1.21.0.tar.gz.sig"]) assert.equal(assetIn([name], "1.21.0"), null, name);
});

test("only this repository's other name is taken for the same address", () => {
  assert.equal(addressReleasedUnder(OLD, NEW), OLD);
  assert.equal(addressReleasedUnder(NEW, OLD), NEW);
  assert.equal(addressReleasedUnder(NEW, NEW), NEW);
  for (const other of [undefined, OLD.replace("owner", "someone"), "https://github.com/owner/ultimate-brain", "https://github.com/owner/other"]) assert.equal(addressReleasedUnder(other, NEW), NEW, String(other));
  assert.equal(addressReleasedUnder(OLD, "https://github.com/owner/a-copy"), "https://github.com/owner/a-copy");
});

test("a snapshot released before the rename is rebuilt byte for byte after it, and one from another owner isn't", async (t) => {
  const repo = initRepo(join(tempDir(t), "fork"));
  const sha = commit(repo, forkFiles(), "fork");
  const work = tempDir(t);
  const write = async (name, repository) => {
    await writeSnapshot(buildSnapshot({ repo, commit: sha, version: "1.0.0", repository }), join(work, name));
    return join(work, name);
  };
  const released = await write("released", OLD);
  assert.equal(await snapshotDifference(released, await write("after", addressReleasedUnder(OLD, NEW))), null);
  const other = OLD.replace("owner", "someone");
  assert.match(await snapshotDifference(await write("other", other), await write("rebuilt", addressReleasedUnder(other, NEW))), /snapshot\.json differs/);
});
