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

test('chaque forfait a un prix positif et un texte dans les deux langues', async () => {
  const { OFFERS } = await import('../src/lib/content.ts');
  for (const o of OFFERS) {
    assert.ok(Number.isInteger(o.price) && o.price > 0, o.id);
    assert.ok(o.title.fr && o.title.en && o.lead.fr && o.lead.en, o.id);
  }
});

test('un forfait payable en ligne a un lien Stripe par langue, distinct, et sa suite après paiement', async () => {
  const { OFFERS, BILLING, CHECKOUT_ORIGIN } = await import('../src/lib/content.ts');
  const payable = OFFERS.filter((o) => 'checkout' in o);
  assert.ok(payable.length > 0, 'plus aucun forfait payable en ligne');
  for (const o of payable) {
    assert.ok('checkout' in o && 'next' in o, o.id);
    for (const l of Object.values(LANG)) {
      // la redirection de /order n'autorise que cette origine : un lien ailleurs échouerait en production
      assert.equal(new URL(o.checkout[l]).origin, CHECKOUT_ORIGIN, `${o.id} ${l}`);
      assert.ok(o.next[l], `${o.id} ${l} : suite après paiement absente`);
    }
    assert.notEqual(o.checkout.fr, o.checkout.en, `${o.id} : le même lien pour les deux langues`);
  }
  // un acompte se fixe après l'échange : jamais de paiement direct
  assert.ok(payable.every((o) => o.billing !== BILLING.deposit), 'un forfait à acompte a un lien de paiement');
});

test('la page merci est hors du plan du site, la page des conditions y est', async () => {
  const { GET } = await import('../src/routes/sitemap.xml/+server.ts');
  const { PATH, PRIVATE_PATH } = await import('../src/lib/content.ts');
  const xml = await GET().text();
  assert.ok(!xml.includes(PRIVATE_PATH.thanks), 'la page merci est dans le plan du site');
  assert.ok(xml.includes(`${PATH.terms}<`), 'la page des conditions manque au plan du site');
});
