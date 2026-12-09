import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isGone } from '../src/lib/gone.ts';

test('les anciennes adresses sont déclarées supprimées', () => {
  assert.equal(isGone('/memes/2026-11-17-gta-6-remplacement'), true);
  assert.equal(isGone('/personnages'), true);
});

test('le portfolio reste servi', () => {
  for (const p of ['/', '/en', '/mentions-legales', '/en/legal-notice', '/work/super.webp']) assert.equal(isGone(p), false, p);
  assert.equal(isGone('/memesx'), false);
});
