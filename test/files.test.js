// A missing precached file makes the service worker install fail with no visible error.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');

test('every precached and manifest file exists', () => {
  const sw = fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8');
  const shell = vm.runInNewContext(`${sw}\nSHELL`, { self: { addEventListener() {} } });
  assert.match(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), /register\('service-worker\.js'\)/);
  const icons =JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8')).icons.map((i) => i.src);
  for (const f of [...shell, ...icons]) {
    assert.ok(fs.existsSync(path.join(root, f === './' ? 'index.html' : f)), `missing file: ${f}`);
  }
});
