// The two repositories' names. Both are renamed on GitHub before the product's 0.25.0; each check takes the old name and
// the new one, so it holds before the rename, after it, and for what was published under the old name.
export const PRODUCT_NAMES = ["ultimate-brain", "sentina-pcs"];
export const SKILLS_NAMES = ["ultimate-brain-skills", "sentina-pcs-skills"];

const PRODUCT_LINK = new RegExp(`^Product: https://github\\.com/[^/]+/(${PRODUCT_NAMES.join("|")})/(issues|pull)/[0-9]+$`);
export const isProductLink = (line) => PRODUCT_LINK.test(line);

/** The names a release's tarball may have: the product calls it after this repository. */
export const assetNames = (version) => SKILLS_NAMES.map((name) => `${name}-${version}.tar.gz`);

/** The tarball's name among a release's `assets`, or null. */
export const assetIn = (assets, version) => assetNames(version).find((name) => assets.includes(name)) ?? null;

/** Whether `named` is the product's repository, under either name, of the owner of `address`. */
export const isProductAddress = (named, address) => PRODUCT_NAMES.some((name) => named === `${address.slice(0, address.lastIndexOf("/"))}/${name}`);

/**
 * The address to rebuild a release with: the one its own manifest names when that is `address` under this repository's
 * other name, else `address` itself, so a release from anywhere else still differs from its rebuild.
 */
export function addressReleasedUnder(named, address) {
  const ending = SKILLS_NAMES.map((name) => `/${name}`).find((end) => address.endsWith(end));
  const same = ending !== undefined && SKILLS_NAMES.some((name) => named === `${address.slice(0, -ending.length)}/${name}`);
  return same ? named : address;
}
