#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

function parseEnvFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const vars = {};
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    vars[key] = val;
  }
  return vars;
}

function diff(fileA, fileB) {
  const a = parseEnvFile(fileA);
  const b = parseEnvFile(fileB);
  const keysA = new Set(Object.keys(a));
  const keysB = new Set(Object.keys(b));

  const onlyInA = [...keysA].filter(k => !keysB.has(k));
  const onlyInB = [...keysB].filter(k => !keysA.has(k));
  const inBoth  = [...keysA].filter(k => keysB.has(k));
  const emptyInA = inBoth.filter(k => !a[k] && b[k]);
  const emptyInB = inBoth.filter(k => a[k] && !b[k]);

  return { onlyInA, onlyInB, emptyInA, emptyInB };
}

function run() {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error('Usage: env-diff <file1> <file2>');
    process.exit(1);
  }
  const [fileA, fileB] = args;
  const result = diff(fileA, fileB);
  let hasIssues = false;

  if (result.onlyInA.length) {
    console.log(`\n⚠  Only in ${path.basename(fileA)}:`);
    result.onlyInA.forEach(k => console.log(`   - ${k}`));
    hasIssues = true;
  }
  if (result.onlyInB.length) {
    console.log(`\n⚠  Only in ${path.basename(fileB)}:`);
    result.onlyInB.forEach(k => console.log(`   - ${k}`));
    hasIssues = true;
  }
  if (result.emptyInA.length) {
    console.log(`\n○  Empty in ${path.basename(fileA)} (set in ${path.basename(fileB)}):`);
    result.emptyInA.forEach(k => console.log(`   - ${k}`));
  }
  if (result.emptyInB.length) {
    console.log(`\n○  Empty in ${path.basename(fileB)} (set in ${path.basename(fileA)}):`);
    result.emptyInB.forEach(k => console.log(`   - ${k}`));
  }
  if (!hasIssues && !result.emptyInA.length && !result.emptyInB.length) {
    console.log('✓  No differences found.');
  }
  process.exit(hasIssues ? 1 : 0);
}

module.exports = { parseEnvFile, diff };
if (require.main === module) run();
