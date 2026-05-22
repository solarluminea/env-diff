const { parseEnvFile, diff } = require('./index.js');
const fs = require('fs');
const assert = require('assert');

fs.writeFileSync('/tmp/a.env', 'A=1\nB=\nC=3\n');
fs.writeFileSync('/tmp/b.env', 'A=1\nB=hello\nD=4\n');

const r = diff('/tmp/a.env', '/tmp/b.env');
assert.deepStrictEqual(r.onlyInA, ['C']);
assert.deepStrictEqual(r.onlyInB, ['D']);
assert.deepStrictEqual(r.emptyInA, ['B']);
console.log('All tests passed ✓');
