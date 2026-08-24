import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const audit = readFileSync(
  new URL('../scraper/code_audit.py', import.meta.url),
  'utf8',
);

test('code audit accepts the configured public support mail link', () => {
  assert.match(audit, /"mailto:support@christkoonce\.com"/);
});
