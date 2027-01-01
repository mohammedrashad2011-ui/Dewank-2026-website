#!/usr/bin/env node
// Fails when a library the site uses has a published security advisory.
//  1. `npm audit` (GitHub's global advisory database): every library, moderate and higher. It is the authority for
//     everything that database has reviewed.
//  2. Advisories a production library has published in its own GitHub project but the global database does not have
//     yet. In December 2026 nodemailer's were live there while `npm audit` still reported nothing.
// Usage: node scripts/dependency-check.mjs   (GITHUB_TOKEN is optional and only raises GitHub's rate limit)
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

// Advisories looked at and left open on purpose. Each one expires, so it is reviewed again.
const accepted = {
  "GHSA-c544-w2m2-j4pv": {
    until: "2027-03-01",
    reason: "mysql2, low: no fixed release yet; it crashes only while reading geometry columns and this database has none.",
  },
};

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const lock = JSON.parse(readFileSync("package-lock.json", "utf8")).packages;
const today = new Date().toISOString().slice(0, 10);
const problems = [];
const npm = (command) => {
  try { return execSync(`npm ${command}`, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }); }
  catch (error) { if (error.stdout) return error.stdout; throw error; }
};

const audit = JSON.parse(npm("audit --json --package-lock-only"));
if (!audit.vulnerabilities) throw new Error("npm audit did not answer: " + JSON.stringify(audit).slice(0, 300));
for (const [name, found] of Object.entries(audit.vulnerabilities)) {
  if (["moderate", "high", "critical"].includes(found.severity)) problems.push(`npm audit: ${name} (${found.severity})`);
}

const headers = { accept: "application/vnd.github+json", "user-agent": "dependency-check" };
if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
// Every item of a GitHub list, following its pages. A list that cannot be read fails the check.
async function list(url) {
  const items = [];
  while (url) {
    const response = await fetch(url, { headers });
    if (!response.ok) throw new Error(`HTTP ${response.status} from ${url}`);
    items.push(...await response.json());
    url = response.headers.get("link")?.match(/<([^>]+)>;\s*rel="next"/)?.[1];
  }
  return items;
}

// "13.4" counts as 13.4.0.
const numbers = (version) => { const [a, b = 0, c = 0] = version.split("-")[0].split(".").map(Number); return [a, b, c]; };
const compare = (a, b) => { const x = numbers(a), y = numbers(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; };
const operators = { ">=": (c) => c >= 0, "<=": (c) => c <= 0, ">": (c) => c > 0, "<": (c) => c < 0, "=": (c) => c === 0 };
// Projects write ranges as "<= 11.4.0", ">= 16.0.0 <= 16.4.0" or a list of exact versions.
// Returns null for a range written any other way.
function inRange(version, range) {
  const text = String(range ?? "").trim();
  const exact = text.split(/[\s,]+/);
  if (exact.every((item) => /^\d+\.\d+\.\d+(-[\w.]+)?$/.test(item))) return exact.includes(version);
  const comparator = /(>=|<=|>|<|=)\s*v?(\d+(?:\.\d+){0,2}(?:-[\w.]+)?)/g;
  const parts = [...text.matchAll(comparator)];
  if (!parts.length || text.replace(comparator, "").replace(/[\s,]/g, "")) return null;
  return parts.every(([, operator, bound]) => operators[operator](compare(version, bound)));
}
// True when the project names a fixed release of the same major line that we are already on or past.
const alreadyFixed = (version, patched) =>
  (String(patched ?? "").match(/\d+\.\d+\.\d+/g) ?? []).some((fix) => numbers(fix)[0] === numbers(version)[0] && compare(version, fix) >= 0);

const watched = [...Object.keys(pkg.dependencies), "react-server-dom-webpack"];
for (const name of watched) {
  const version = lock[`node_modules/${name}`]?.version;
  if (!version) continue;
  // npm gives either a full GitHub address or the short "owner/repo" form.
  const project = npm(`view ${name} repository.url`).trim().match(/(?:github\.com[/:]|^)([\w.-]+)\/([\w.-]+?)(?:\.git)?$/);
  if (!project) { problems.push(`${name}: no GitHub project to check`); continue; }
  const inGlobalDatabase = new Set((await list(`https://api.github.com/advisories?ecosystem=npm&affects=${name}&per_page=100`)).map((a) => a.ghsa_id));
  for (const advisory of await list(`https://api.github.com/repos/${project[1]}/${project[2]}/security-advisories?state=published&per_page=100`)) {
    if (advisory.withdrawn_at || inGlobalDatabase.has(advisory.ghsa_id)) continue;
    if (accepted[advisory.ghsa_id]?.until >= today) continue;
    for (const entry of advisory.vulnerabilities ?? []) {
      if (entry.package?.name !== name) continue;
      const hit = inRange(version, entry.vulnerable_version_range);
      if (hit === false || alreadyFixed(version, entry.patched_versions)) continue;
      const note = hit === null ? `, read this range by hand: "${entry.vulnerable_version_range}"` : "";
      problems.push(`${name}@${version}: ${advisory.ghsa_id} (${advisory.severity ?? "unrated"}), fixed in ${entry.patched_versions || "no release yet"}${note}`);
    }
  }
}

if (problems.length) {
  console.error(`Dependency check failed:\n  ${[...new Set(problems)].join("\n  ")}`);
  process.exit(1);
}
console.log(`Dependency check passed: ${watched.length} production libraries and npm audit.`);
