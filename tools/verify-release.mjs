#!/usr/bin/env node
/**
 * Reproduce a released snapshot from its tag (spec/skills-delivery.md §12.2 item 1): download the release's tarball,
 * rebuild the tag's commit, and check that both validate (§2.3), that every file is byte-identical, and that the notes'
 * Integrity and Tarball-SHA256 lines match.
 *
 *   node tools/verify-release.mjs --tag brain-v1.0.0 [--repo owner/ultimate-brain-skills]
 */
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readdir, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { assetIn, assetNames } from "./lib/addresses.mjs";
import { ROOT, loadSchema, parseArgs, run } from "./lib/cli.mjs";
import { git } from "./lib/git.mjs";
import { listFiles, rebuildReleased, snapshotDifference, tagVersion } from "./lib/release.mjs";
import { sha256, validateSnapshot, writeSnapshot } from "./lib/snapshot.mjs";

await run(async () => {
  const args = parseArgs(process.argv.slice(2));
  const repo = typeof args.repo === "string" ? args.repo : process.env.GITHUB_REPOSITORY;
  if (typeof args.tag !== "string" || !repo) throw new Error("usage: verify-release.mjs --tag brain-v<version> --repo <owner>/<repo>");
  const version = tagVersion(args.tag);
  if (version === null) throw new Error(`${args.tag} is not a brain-v tag`);
  const work = await mkdtemp(join(tmpdir(), "ubs-verify-"));
  const download = join(work, "download");
  const released = join(work, "released");
  const rebuilt = join(work, "rebuilt");
  execFileSync("gh", ["release", "download", args.tag, "--repo", repo, "--dir", download]);
  const name = assetIn(await readdir(download), version);
  if (name === null) throw new Error(`the release has no asset ${assetNames(version).join(" or ")}`);
  const tarball = join(download, name);
  await mkdir(released);
  execFileSync("tar", ["-xzf", tarball, "-C", released]);
  const schema = loadSchema();
  const checked = async (label, folder) => {
    const reason = await validateSnapshot(folder, schema);
    if (reason !== null) throw new Error(`${label} snapshot is invalid: ${reason}`);
  };
  await checked("released", released);

  git(ROOT, ["fetch", "--quiet", "--force", "origin", `refs/tags/${args.tag}:refs/tags/${args.tag}`]);
  const named = JSON.parse(await readFile(join(released, "snapshot.json"), "utf8")).source;
  const built = rebuildReleased({ repo: ROOT, tag: args.tag, named, address: `https://github.com/${repo}` });
  await writeSnapshot(built, rebuilt);
  await checked("rebuilt", rebuilt);
  const difference = await snapshotDifference(released, rebuilt);
  if (difference !== null) throw new Error(`the release and the rebuild differ: ${difference}`);
  const notes = JSON.parse(execFileSync("gh", ["release", "view", args.tag, "--repo", repo, "--json", "body"], { encoding: "utf8" })).body;
  const integrity = built.manifest.integrity;
  if (!notes.includes(`Integrity: ${integrity}`)) throw new Error(`the notes' Integrity line doesn't say ${integrity}`);
  if (!notes.includes(`Tarball-SHA256: ${sha256(await readFile(tarball))}`)) throw new Error("the notes' Tarball-SHA256 line doesn't match the asset");
  console.log(`reproduced ${args.tag}: ${(await listFiles(released)).length} files byte-identical, both valid, integrity ${integrity}`);
});
