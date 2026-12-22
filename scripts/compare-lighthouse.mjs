import { appendFileSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const [baseDir, headDir] = process.argv.slice(2);
const METRICS = {
  FCP: "first-contentful-paint",
  LCP: "largest-contentful-paint",
};
const MAX_INCREASE_RATIO = 1.2;
const MIN_INCREASE_MS = 200;

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
};

function medians(dir) {
  const pages = {};
  for (const file of readdirSync(dir).filter((f) => /^lhr-.*\.json$/.test(f))) {
    const report = JSON.parse(readFileSync(join(dir, file), "utf8"));
    const page = new URL(report.finalUrl).pathname;
    for (const [name, id] of Object.entries(METRICS)) {
      pages[page] ??= {};
      (pages[page][name] ??= []).push(report.audits[id].numericValue);
    }
  }
  return Object.fromEntries(
    Object.entries(pages).map(([page, metrics]) => [
      page,
      Object.fromEntries(
        Object.entries(metrics).map(([name, values]) => [name, median(values)]),
      ),
    ]),
  );
}

const base = medians(baseDir);
const head = medians(headDir);
const rows = [];
let regressed = false;

for (const page of Object.keys(head)) {
  for (const name of Object.keys(METRICS)) {
    const before = base[page]?.[name];
    const after = head[page][name];
    if (before === undefined) continue;
    const slower =
      after > before * MAX_INCREASE_RATIO && after - before > MIN_INCREASE_MS;
    regressed ||= slower;
    rows.push(
      `| ${page} | ${name} | ${Math.round(before)} ms | ${Math.round(after)} ms | ${slower ? "slower" : "ok"} |`,
    );
  }
}

const table = [
  "| Page | Metric | Base | This PR | |",
  "| --- | --- | --- | --- | --- |",
  ...rows,
].join("\n");
console.log(table);
if (process.env.GITHUB_STEP_SUMMARY) {
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${table}\n`);
}
process.exit(regressed ? 1 : 0);
