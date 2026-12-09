import { test } from 'node:test';
import assert from 'node:assert/strict';
import { href, LANG, langFromPath, stripLang } from '../src/lib/i18n.ts';

test('le français est à la racine, l’anglais sous /en', () => {
  assert.equal(href(LANG.fr, '/'), '/');
  assert.equal(href(LANG.fr, '/work'), '/work');
  assert.equal(href(LANG.en, '/'), '/en');
  assert.equal(href(LANG.en, '/work'), '/en/work');
});

test('la langue et le chemin se lisent dans l’adresse', () => {
  assert.equal(langFromPath('/'), LANG.fr);
  assert.equal(langFromPath('/en/work/isno-super'), LANG.en);
  assert.equal(langFromPath('/energie'), LANG.fr);
  assert.equal(stripLang('/en'), '/');
  assert.equal(stripLang('/en/contact'), '/contact');
});
