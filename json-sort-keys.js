#!/usr/bin/env node
"use strict";

const fs = require("node:fs");

function usage() {
  console.log(`Usage: node json-sort-keys.js [file.json] [--indent 2]

Recursively sort JSON object keys deterministically for clean diffs.`);
}

function sortKeys(val) {
  if (Array.isArray(val)) return val.map(sortKeys);
  if (val && typeof val === "object") {
    const out = {};
    for (const k of Object.keys(val).sort()) out[k] = sortKeys(val[k]);
    return out;
  }
  return val;
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  usage();
  process.exit(0);
}

let indent = 2, file = null;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--indent" && args[i + 1]) indent = parseInt(args[++i], 10);
  else file = args[i];
}

const raw = file && file !== "-" ? fs.readFileSync(file, "utf8") : fs.readFileSync(0, "utf8");
console.log(JSON.stringify(sortKeys(JSON.parse(raw)), null, indent));
