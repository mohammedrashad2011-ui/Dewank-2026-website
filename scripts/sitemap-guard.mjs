#!/usr/bin/env node
// SEO Sitemap Guard CLI. Collects git, source and build inputs and runs the rules in sitemap-guard-lib.mjs.
// Usage (from a full clone, after npm run build):
//   node scripts/sitemap-guard.mjs [--base origin/main] [--head HEAD] [--build .next]
// The change starts at the last commit on the base that touched app/lib/priority-sitemap.json, so copy changes that
// were never recorded are caught by the next PR that runs the guard. Exits 1 on any error, including a missing build.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { evaluateGuard, routeOfPage, substantiveChange } from "./sitemap-guard-lib.mjs";

const argv = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : fallback;
};
const baseArg = opt("base", "origin/main");
const headArg = opt("head", "HEAD");
const buildDir = opt("build", ".next");
const today = new Date().toISOString().slice(0, 10);

const git = (args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
const gitOrNull = (args) => {
  try { return git(args); } catch { return null; }
};

const baseSha = git(["rev-parse", baseArg]).trim();
const headSha = git(["rev-parse", headArg]).trim();
const registryPath = "app/lib/priority-sitemap.json";
const lastmodPath = "app/lib/sitemap-lastmod.json";
const lastRegistryCommit = (gitOrNull(["log", "-1", "--format=%H", baseSha, "--", registryPath]) ?? "").trim();
const sinceRef = lastRegistryCommit || git(["merge-base", baseSha, headSha]).trim();
const rangeCommits = new Set((gitOrNull(["rev-list", `${sinceRef}..${headSha}`]) ?? "").split("\n").filter(Boolean));

// Whether one commit changed reader-facing copy or an actual price under a path (file or folder).
const substantiveCommit = new Map();
function commitIsSubstantive(sha, pathspec) {
  const key = `${sha}:${pathspec}`;
  if (substantiveCommit.has(key)) return substantiveCommit.get(key);
  const text = gitOrNull(["show", "--unified=0", "-M", "--format=", sha, "--", pathspec]) ?? "";
  const perFile = new Map();
  let file = null;
  for (const line of text.split("\n")) {
    if (line.startsWith("diff --git ")) {
      const m = / b\/(.+)$/.exec(line);
      file = m && /\.(tsx?|mjs)$/.test(m[1]) && m[1].startsWith("app/") ? m[1] : null;
      if (file && !perFile.has(file)) perFile.set(file, { file, added: [], removed: [] });
    } else if (file && line.startsWith("+") && !line.startsWith("+++")) perFile.get(file).added.push(line.slice(1));
    else if (file && line.startsWith("-") && !line.startsWith("---")) perFile.get(file).removed.push(line.slice(1));
  }
  const result = [...perFile.values()].some(c => substantiveChange(c.added, c.removed, c.file));
  substantiveCommit.set(key, result);
  return result;
}

// Changed range: per-file status and added/removed lines under app/.
const nameStatus = git(["diff", "--name-status", "-M", sinceRef, headSha, "--", "app"]);
const statusByFile = new Map();
for (const line of nameStatus.split("\n").filter(Boolean)) {
  const parts = line.split("\t");
  statusByFile.set(parts[parts.length - 1], parts[0][0]);
}
const changes = new Map();
let current = null;
for (const line of git(["diff", "--unified=0", "-M", sinceRef, headSha, "--", "app"]).split("\n")) {
  if (line.startsWith("diff --git ")) {
    const m = / b\/(.+)$/.exec(line);
    current = m ? m[1] : null;
    if (current && !changes.has(current)) changes.set(current, { file: current, status: statusByFile.get(current) ?? "M", added: [], removed: [] });
  } else if (current && line.startsWith("+") && !line.startsWith("+++")) {
    changes.get(current).added.push(line.slice(1));
  } else if (current && line.startsWith("-") && !line.startsWith("---")) {
    changes.get(current).removed.push(line.slice(1));
  }
}

// Latest substantive commit of each changed module (YYYY-MM-DD, UTC). Shared modules carry their own date.
const fileLatest = {};
for (const c of changes.values()) {
  if (c.status === "D" || !/\.(tsx?|mjs)$/.test(c.file)) continue;
  const rows = (gitOrNull(["log", "--format=%H %cI", `${sinceRef}..${headSha}`, "--", c.file]) ?? "").split("\n").filter(Boolean);
  for (const row of rows) {
    const [sha, iso] = row.split(" ");
    if (commitIsSubstantive(sha, c.file)) { fileLatest[c.file] = new Date(iso).toISOString().slice(0, 10); break; }
  }
}

// Current source of every app module (import graph and noindex checks).
function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(tsx?|mjs)$/.test(entry)) out.push(full.split(path.sep).join("/"));
  }
  return out;
}
const files = {};
for (const f of walk("app")) files[f] = readFileSync(f, "utf8");

const readJsonAt = (ref, file) => {
  const text = ref === null ? (existsSync(file) ? readFileSync(file, "utf8") : null) : gitOrNull(["show", `${ref}:${file}`]);
  return text === null ? null : JSON.parse(text);
};
const registryHead = readJsonAt(null, registryPath);
const registryBase = readJsonAt(baseSha, registryPath) ?? { reviewedUpdates: {} };
const lastmodHead = readJsonAt(null, lastmodPath);
const lastmodBase = readJsonAt(baseSha, lastmodPath) ?? {};

// Built sitemaps, as they ship: the XML that `npm run build` wrote. Missing files stay null and fail the guard.
function readSitemap(name) {
  const file = path.join(buildDir, `server/app/${name}.body`);
  if (!existsSync(file)) return null;
  const xml = readFileSync(file, "utf8");
  const routes = new Map();
  for (const m of xml.matchAll(/<loc>https:\/\/dewank\.com([^<]*)<\/loc>\s*(?:<lastmod>([^<]*)<\/lastmod>)?/g)) {
    routes.set(m[1] || "/", m[2] ? m[2].slice(0, 10) : undefined);
  }
  return routes;
}
const mainRoutes = readSitemap("sitemap.xml");
const priorityRoutes = readSitemap("sitemap-priority.xml");
const mainSitemap = mainRoutes ? new Set(mainRoutes.keys()) : null;
const mainXml = mainRoutes ? new Map([...mainRoutes].filter(([, d]) => d)) : null;
const priorityXml = priorityRoutes ? new Map([...priorityRoutes].filter(([, d]) => d)) : null;

// Latest substantive commit touching each page's own folder inside the range (YYYY-MM-DD, UTC).
const latestCommit = {};
for (const f of Object.keys(files)) {
  const route = routeOfPage(f);
  if (route === null) continue;
  const dir = path.posix.dirname(f);
  const rows = (gitOrNull(["log", "--format=%H %cI", `${sinceRef}..${headSha}`, "--", dir]) ?? "").split("\n").filter(Boolean);
  for (const row of rows) {
    const [sha, iso] = row.split(" ");
    if (commitIsSubstantive(sha, dir)) { latestCommit[route] = new Date(iso).toISOString().slice(0, 10); break; }
  }
}

// Exemptions: each one is bound to a commit of this change (see evaluateGuard). Malformed JSON fails the guard.
const exemptionsPath = "scripts/sitemap-guard-exemptions.json";
let exemptions = {};
try {
  exemptions = existsSync(exemptionsPath) ? JSON.parse(readFileSync(exemptionsPath, "utf8")).exemptions ?? {} : {};
} catch (error) {
  console.error(`ERROR: ${exemptionsPath} is not valid JSON: ${error.message}`);
  process.exit(1);
}

const result = evaluateGuard({
  changes: [...changes.values()],
  files,
  registryHead,
  registryBase,
  lastmodHead,
  lastmodBase,
  mainSitemap,
  mainXml,
  priorityXml,
  latestCommit,
  fileLatest,
  rangeCommits,
  exemptions,
  today,
});

console.log(`SEO Sitemap Guard: range ${sinceRef.slice(0, 7)}..${headSha.slice(0, 7)}, base ${baseArg}`);
console.log(`built main sitemap: ${mainRoutes ? `${mainRoutes.size} URLs` : "NOT FOUND"}; built priority sitemap: ${priorityRoutes ? `${priorityRoutes.size} URLs` : "NOT FOUND"}`);
console.log(`affected pages (${result.affectedRoutes.length}): ${result.affectedRoutes.join(", ") || "none"}`);
if (result.newRoutes.length) console.log(`new pages (not required): ${result.newRoutes.join(", ")}`);
for (const n of result.notes) console.log(`note: ${n}`);
if (!result.ok) {
  for (const e of result.errors) console.error(`ERROR: ${e}`);
  console.error(`SEO Sitemap Guard failed with ${result.errors.length} error(s).`);
  process.exit(1);
}
console.log("SEO Sitemap Guard passed.");
