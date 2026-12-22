import { unstable_cache } from "next/cache";
import { GITHUB_USERNAME } from "./github";

export interface PinnedRepo {
  name: string;
  description: string;
  url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  /** Year the repository was created. */
  year: number;
  /** Images found in the repository, best cover first (max MAX_IMAGES). */
  images: string[];
  /** App icon, only looked up when there are no images. */
  icon: string | null;
}

type TreeFile = { path: string; type: string; size?: number };

const API = "https://api.github.com";
const MAX_IMAGES = 5;
const MAX_BYTES = 4 * 1024 * 1024;
const MIN_BYTES = 2 * 1024;
const IMAGE = /\.(png|jpe?g|gif|webp|avif)$/i;
/** Folders in the repository root that hold presentation images. */
const IMAGE_DIRS = /^(docs?|docus|documents|screenshots?|assets)\//i;
/** File names that say "this shows the project", wherever they are. */
const COVER_NAME = /(screenshot|preview|banner|cover|hero|demo)/i;
const ICON_NAME = /(icon|logo|\d+x\d+)/i;

/** GitHub request that falls back to anonymous access when the token is missing or rejected. */
async function github(path: string, init: RequestInit = {}): Promise<any> {
  const token = process.env.GITHUB_TOKEN;
  const request = (auth: boolean) =>
    fetch(API + path, {
      ...init,
      cache: "no-store",
      headers: { Accept: "application/vnd.github+json", ...(auth ? { Authorization: `Bearer ${token}` } : {}) },
    });
  let res = await request(Boolean(token));
  if (token && res.status === 401) res = await request(false);
  if (!res.ok) throw new Error(`GitHub API error (${res.status})`);
  return res.json();
}

/** Pinned repository names in profile order: from the API, or from the public profile page without a working token. */
async function getPinnedNames(user: string): Promise<string[]> {
  if (process.env.GITHUB_TOKEN) {
    try {
      const json = await github("/graphql", {
        method: "POST",
        body: JSON.stringify({
          query: "query($u: String!) { user(login: $u) { pinnedItems(first: 6, types: REPOSITORY) { nodes { ... on Repository { name owner { login } } } } } }",
          variables: { u: user },
        }),
      });
      const nodes: any[] | undefined = json.data?.user?.pinnedItems?.nodes;
      if (nodes?.length) return nodes.filter((n) => n.owner.login.toLowerCase() === user.toLowerCase()).map((n) => n.name);
    } catch {
      // fall through to the profile page
    }
  }
  const res = await fetch(`https://github.com/${user}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`GitHub profile error (${res.status})`);
  const html = await res.text();
  const links = html.match(/<a\b[^>]*PINNED_REPO[^>]*>/g) ?? [];
  const names = links.map((a) => a.match(/href="\/([^/"]+)\/([^/"]+)"/)).filter((m) => m?.[1].toLowerCase() === user.toLowerCase());
  return [...new Set(names.map((m) => m![2]))];
}

/** Lower is better: named like a cover, then docs-style folders before assets, stills before GIFs, shallow before deep. */
function coverRank(path: string) {
  const file = path.split("/").pop()!;
  return (
    (COVER_NAME.test(file) ? 0 : 1000) +
    (IMAGE_DIRS.test(path) ? 0 : 500) +
    (/^assets\//i.test(path) ? 100 : 0) +
    (/\.gif$/i.test(file) ? 50 : 0) +
    path.split("/").length
  );
}

/** Picks a repository's cover images, or its app icon when it has none. */
function pickImages(files: TreeFile[]): { images: string[]; icon: string | null } {
  const all = files.filter((f) => f.type === "blob" && IMAGE.test(f.path) && !/favicon/i.test(f.path) && (f.size ?? 0) <= MAX_BYTES);
  const images = all
    .filter(({ path, size = 0 }) => {
      const file = path.split("/").pop()!;
      if (size < MIN_BYTES) return false;
      return COVER_NAME.test(file) || (IMAGE_DIRS.test(path) && !ICON_NAME.test(file));
    })
    .map((f) => f.path)
    .sort((a, b) => coverRank(a) - coverRank(b) || a.localeCompare(b))
    .slice(0, MAX_IMAGES);
  if (images.length) return { images, icon: null };
  const icons = all.filter((f) => ICON_NAME.test(f.path.split("/").pop()!)).sort((a, b) => (b.size ?? 0) - (a.size ?? 0));
  return { images, icon: icons[0]?.path ?? null };
}

async function loadPinnedRepos(): Promise<PinnedRepo[]> {
  const user = process.env.GITHUB_USERNAME || GITHUB_USERNAME;
  const [names, repos] = await Promise.all([getPinnedNames(user), github(`/users/${user}/repos?per_page=100&sort=pushed`)]);
  const picked = names.map((name) => repos.find((r: any) => r.name === name)).filter(Boolean);
  if (!picked.length) throw new Error("No pinned repositories found");

  return Promise.all(
    picked.map(async (r: any) => {
      const branch = encodeURIComponent(r.default_branch);
      // a failed tree throws, so a half-loaded list is never cached
      const { tree } = await github(`/repos/${r.full_name}/git/trees/${branch}?recursive=1`);
      const raw = (path: string) =>
        `https://raw.githubusercontent.com/${r.full_name}/${branch}/${path.split("/").map(encodeURIComponent).join("/")}`;
      const { images, icon } = pickImages(tree);
      return {
        name: r.name,
        description: r.description ?? "",
        url: r.html_url,
        homepage: r.homepage || null,
        language: r.language,
        topics: r.topics ?? [],
        year: new Date(r.created_at).getFullYear(),
        images: images.map(raw),
        icon: icon && raw(icon),
      };
    }),
  );
}

/** Repositories pinned on the GitHub profile, in profile order. Refreshed hourly. */
export const getPinnedRepos = unstable_cache(loadPinnedRepos, ["github-pinned-repos"], { revalidate: 3600 });
