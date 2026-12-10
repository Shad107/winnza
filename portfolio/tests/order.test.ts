import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CLIENT_KIND, CLIENT_QUESTIONS, OFFER, OFFERS, QUESTION_KIND, questionsOf } from '../src/lib/content.ts';
import { checkoutUrl, isOrderValid, orderRef, readOrder, serviceRequest } from '../src/lib/server/order.ts';

const audit = OFFERS.find((o) => o.id === OFFER.audit)!;
const form = (values: Record<string, string>): FormData => {
  const f = new FormData();
  for (const [k, v] of Object.entries(values)) f.set(k, v);
  return f;
};
const good = { name: 'Claire Client', email: 'claire@example.test', client: CLIENT_KIND.business, site: 'https://exemple.fr', goal: 'leads' };

test('chaque forfait payable en ligne pose ses questions, aux noms uniques et sans collision avec le piège', () => {
  for (const o of OFFERS.filter((x) => 'checkout' in x)) {
    assert.ok((o.questions ?? []).length > 0, `${o.id} : aucune question avant paiement`);
    const ids = questionsOf(o).map((q) => q.id);
    assert.equal(new Set(ids).size, ids.length, `${o.id} : deux questions portent le même nom`);
    assert.ok(!ids.includes('website'), `${o.id} : une question prend le nom du champ piège`);
    for (const q of questionsOf(o)) {
      assert.ok(q.label.fr && q.label.en, `${o.id}/${q.id}`);
      if (q.kind === QUESTION_KIND.choice) assert.ok((q.options ?? []).length >= 2, `${o.id}/${q.id} : liste vide`);
    }
  }
  assert.ok(CLIENT_QUESTIONS.some((q) => q.id === 'client'), 'particulier ou professionnel : la question décide du droit de rétractation');
});

test('validation : réponses obligatoires, e-mail valide, choix dans la liste, facultatif vide accepté', () => {
  assert.equal(isOrderValid(audit, readOrder(form(good), audit)), true);
  assert.equal(isOrderValid(audit, readOrder(form({ ...good, site: '' }), audit)), false, 'obligatoire vide accepté');
  assert.equal(isOrderValid(audit, readOrder(form({ ...good, email: 'pas-une-adresse' }), audit)), false);
  assert.equal(isOrderValid(audit, readOrder(form({ ...good, goal: 'inventé' }), audit)), false, 'choix hors liste accepté');
  assert.equal(isOrderValid(audit, readOrder(form({ ...good, site: 'x'.repeat(201) }), audit)), false, 'réponse trop longue acceptée');
  assert.equal(isOrderValid(audit, readOrder(form({ ...good, concern: '' }), audit)), true);
});

test('référence : date du jour puis quatre caractères sans ambiguïté, admise par Stripe', () => {
  const ref = orderRef(new Date('2026-12-10T12:00:00Z'), () => 0);
  assert.equal(ref, 'W261210-AAAA');
  assert.match(orderRef(new Date()), /^W\d{6}-[A-HJ-NP-Z2-9]{4}$/);
});

test('paiement : le lien Stripe du forfait, avec la référence, l’e-mail et la langue', () => {
  const url = new URL(checkoutUrl(audit, 'en', 'W261210-K7Q2', 'claire@example.test') ?? '');
  assert.equal(url.origin + url.pathname, audit.checkout?.en);
  assert.equal(url.searchParams.get('client_reference_id'), 'W261210-K7Q2');
  assert.equal(url.searchParams.get('prefilled_email'), 'claire@example.test');
  assert.equal(url.searchParams.get('locale'), 'en');
});

test('demande transmise à isno.fr : réponses en clair (libellé du choix), sans nom ni e-mail en double', () => {
  const r = serviceRequest(audit, 'fr', 'W261210-K7Q2', readOrder(form(good), audit));
  assert.equal(r.ref, 'W261210-K7Q2');
  assert.equal(r.offer, OFFER.audit);
  assert.equal(r.email, 'claire@example.test');
  assert.deepEqual(r.answers.find((a) => a.label === 'Objectif principal'), { label: 'Objectif principal', value: 'Plus de demandes ou de ventes' });
  assert.ok(r.answers.some((a) => a.value === 'Un professionnel'));
  assert.ok(!r.answers.some((a) => a.label === 'Votre nom' || a.label === 'E-mail'), 'nom ou e-mail répétés dans les réponses');
  assert.ok(!r.answers.some((a) => a.label === 'Ce qui vous inquiète le plus'), 'question facultative vide transmise');
  // la forme que le connecteur accepte : référence W + date + 4 caractères
  assert.match(r.ref, /^W\d{6}-[A-Z0-9]{4}$/);
});

test('l’action envoie les réponses AVANT de rediriger vers le paiement, et refuse sans elles', () => {
  // Lecture de la source, comme ailleurs pour les routes POST : retirer l'envoi ou sa garde doit échouer.
  const src = readFileSync(new URL('../src/routes/[[lang=lang]]/order/+page.server.ts', import.meta.url), 'utf8');
  const send = src.indexOf('await sendOrder(');
  const guard = src.indexOf('if (!sent || pay === null) return fail(');
  const go = src.indexOf('redirect(303, pay, { external: [CHECKOUT_ORIGIN] })');
  assert.ok(send > 0 && guard > send && go > guard, 'l’ordre envoi, garde, redirection n’est plus respecté');
  assert.match(src, /if \(!isOrderValid\(offer, o\)\) return fail\(/);
});
