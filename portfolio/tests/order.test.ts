import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CLIENT_KIND, CLIENT_QUESTIONS, OFFER, OFFERS, QUESTION_KIND, questionsOf, FREE_QUESTION } from '../src/lib/content.ts';
import { areFilesValid, checkoutUrl, fileRules, FILES_FIELD, isOrderValid, orderForm, orderRef, readOrder, serviceRequest } from '../src/lib/server/order.ts';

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
  const guard = src.indexOf('if (sent !== SEND.sent || pay === null) return fail(');
  const go = src.indexOf('redirect(303, pay, { external: [CHECKOUT_ORIGIN] })');
  assert.ok(send > 0 && guard > send && go > guard, 'l’ordre envoi, garde, redirection n’est plus respecté');
  assert.match(src, /if \(!isOrderValid\(offer, o\)\) return fail\(/);
  // les documents passent les règles du connecteur avant tout envoi
  const files = src.indexOf('if (!areFilesValid(o.files, await fileRules())) return fail(');
  assert.ok(files > 0 && files < send, 'des documents partent sans contrôle');
});

const RULES = { maxFiles: 3, maxFileBytes: 10, maxTotalBytes: 15, extensions: ['pdf', 'jpg'] };
const file = (name: string, size: number) => new File([new Uint8Array(size)], name);

test('documents : nombre, type, taille unitaire et totale ; aucun sans règles', () => {
  assert.equal(areFilesValid([], null), true, 'une commande sans document dépend du connecteur');
  assert.equal(areFilesValid([file('a.pdf', 5)], null), false, 'des documents admis sans règles publiées');
  assert.equal(areFilesValid([file('cahier.PDF', 10), file('photo.jpg', 5)], RULES), true);
  assert.equal(areFilesValid([file('a.exe', 5)], RULES), false);
  assert.equal(areFilesValid([file('a.pdf', 0)], RULES), false);
  assert.equal(areFilesValid([file('a.pdf', 11)], RULES), false);
  assert.equal(areFilesValid([file('a.pdf', 8), file('b.pdf', 8)], RULES), false);
  assert.equal(areFilesValid([file('a.pdf', 1), file('b.pdf', 1), file('c.pdf', 1), file('d.pdf', 1)], RULES), false);
});

test('documents : un champ laissé vide n’en est pas un, et ils partent avec la demande', async () => {
  const f = form(good);
  f.append(FILES_FIELD, new File([], ''));
  assert.equal(readOrder(f, audit).files.length, 0);
  f.append(FILES_FIELD, file('cahier.pdf', 4));
  const o = readOrder(f, audit);
  assert.equal(o.files.length, 1);
  const sent = orderForm(audit, 'fr', 'W261210-K7Q2', o);
  assert.equal(JSON.parse(String(sent.get('request'))).ref, 'W261210-K7Q2');
  assert.deepEqual(sent.getAll(FILES_FIELD).map((x) => (x as File).name), ['cahier.pdf']);
});

test('règles : lues sur le connecteur, refusées si leur forme change, null s’il ne répond pas', async () => {
  const realFetch = globalThis.fetch;
  process.env.SERVICE_REQUEST_URL = 'https://connecteur.test/shop/service-request';
  const asked: string[] = [];
  try {
    globalThis.fetch = (async (u: string) => { asked.push(String(u)); return new Response(JSON.stringify({ ...RULES, maxFiles: 'dix' })); }) as typeof fetch;
    assert.equal(await fileRules(1), null, 'une règle de forme inconnue est acceptée');
    assert.deepEqual(asked, ['https://connecteur.test/shop/service-request/rules']);
    globalThis.fetch = (async () => { throw new Error('muet'); }) as typeof fetch;
    assert.equal(await fileRules(2), null);
    globalThis.fetch = (async () => new Response(JSON.stringify(RULES))) as typeof fetch;
    assert.deepEqual(await fileRules(3), RULES);
  } finally {
    globalThis.fetch = realFetch;
    delete process.env.SERVICE_REQUEST_URL;
  }
});

test('le champ libre est posé à la fin de chaque commande', () => {
  for (const o of OFFERS) assert.equal(questionsOf(o).at(-1)?.id, FREE_QUESTION.id, o.id);
});
