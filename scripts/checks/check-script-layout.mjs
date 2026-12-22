import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fromRepo } from "../lib/repo-paths.mjs";

// Native Node tools/tests stay dependency-free; typed generators use tsx.
// Shell packaging is platform-specific and never mixed into Node tooling.
const rootLocations = new Map([
  ["agents", /\.mjs$/],
  ["checks", /\.mjs$/],
  ["content", /\.mts$/],
  ["deploy", /\.mjs$/],
  ["lib", /\.mjs$/],
  ["qa", /(?:\.mjs|^(?:generate-home-qa|quiz-progression-audit)\.mts)$/],
  ["qa/canvas", /\.mjs$/],
  ["qa/windows", /\.ps1$/],
  ["assets/art", /\.mts$/],
  ["assets/music", /\.mts$/],
]);
const scriptTrees = new Map([
  ["scripts", rootLocations],
  ["web/scripts", new Map([["assets", /\.mjs$/], ["qa", /\.mjs$/]])],
  ["mobile/scripts", new Map([["assets", /\.mjs$/], ["checks", /\.mjs$/]])],
  ["packages/game-assets/scripts", new Map([
    ["manifests", /\.mjs$/], ["art", /\.mjs$/], ["art/windows", /\.ps1$/],
  ])],
  [".github/scripts", new Map([["linear", /\.py$/], ["sprint", /\.mjs$/],
    ["sprint/weekly-report", /\.mjs$/]])],
]);
const failures = [];
const files = [];

function isFile(file) {
  try { return statSync(file).isFile(); }
  catch { return false; }
}

function visit(base, locations, directory = "") {
  for (const entry of readdirSync(fromRepo(base, directory), { withFileTypes: true })) {
    const relative = path.posix.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (![...locations.keys()].some(location => location === relative || location.startsWith(relative + "/"))) {
        failures.push(`${base}/${relative}: unknown script category`);
      } else visit(base, locations, relative);
    } else if (entry.isFile() && locations.get(directory)?.test(entry.name)) {
      files.push(fromRepo(base, relative));
    } else failures.push(`${base}/${relative}: use the category's file extension and directory`);
  }
}

for (const [base, locations] of scriptTrees) {
  // Smaller checkouts can omit optional workspaces; npm references are checked below.
  try { statSync(fromRepo(base)); } catch { continue; }
  visit(base, locations);
}
for (const file of files.filter(file => /\.(mjs|mts)$/.test(file))) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(/(?:\bfrom\s+|\bimport\s*)["'](\.[^"']+)["']/g)) {
    const target = path.resolve(path.dirname(file), match[1]);
    if (![target, ...[".ts", ".mts", ".mjs", ".js", "/index.ts"].map(extension => target + extension)].some(isFile)) {
      failures.push(`${file}: missing relative import ${match[1]}`);
    }
  }
}
let sharedPackages = [];
try {
  sharedPackages = readdirSync(fromRepo("packages"), { withFileTypes: true })
    .filter(entry => entry.isDirectory()).map(entry => `packages/${entry.name}/package.json`);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
const packageFiles = ["package.json", "web/package.json", "mobile/package.json",
  ...sharedPackages,
].filter(file => isFile(fromRepo(file)));
for (const file of packageFiles) {
  const commands = JSON.parse(readFileSync(fromRepo(file), "utf8")).scripts ?? {};
  for (const [name, command] of Object.entries(commands)) {
    for (const match of command.matchAll(/[\w./-]*scripts\/[\w./-]+\.(?:mjs|mts|ps1|py)\b/g)) {
      if (!isFile(fromRepo(path.dirname(file), match[0]))) failures.push(`${file} npm ${name}: missing ${match[0]}`);
    }
  }
}
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else console.log(`Script layout and entry points are valid (${files.length} files).`);
