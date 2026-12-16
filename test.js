'use strict';

const assert = require('node:assert/strict');
const { formatNote, run } = require('./index.js');

// In-memory tests: no files, clocks, or environment-dependent values.
function invoke(args) {
  let stdout = '';
  let stderr = '';
  const code = run(
    args,
    { write: text => { stdout += text; } },
    { write: text => { stderr += text; } }
  );
  return { code, stdout, stderr };
}

assert.equal(formatNote(' Ideas ', ' Build something. '), '# Ideas\n\nBuild something.\n');
assert.equal(formatNote('Empty'), '# Empty\n');
assert.equal(formatNote('Lines', 'one\r\ntwo\rthree'), '# Lines\n\none\ntwo\nthree\n');
assert.equal(formatNote('Catatan', 'Kopi ☕'), '# Catatan\n\nKopi ☕\n');
assert.throws(() => formatNote('   '), /non-empty line/);
assert.throws(() => formatNote('one\ntwo'), /non-empty line/);
assert.throws(() => formatNote(null), TypeError);
assert.throws(() => formatNote('Title', 42), TypeError);

assert.deepEqual(invoke(['Plan', 'Ship it']), {
  code: 0, stdout: '# Plan\n\nShip it\n', stderr: ''
});
assert.deepEqual(invoke(['--help']), {
  code: 0, stdout: 'Usage: node index.js <title> [body]\n', stderr: ''
});
for (const args of [[], ['a', 'b', 'c'], [''], ['a\nb']]) {
  const result = invoke(args);
  assert.equal(result.code, 1);
  assert.equal(result.stdout, '');
  assert.notEqual(result.stderr, '');
}

console.log('All tests passed.');
