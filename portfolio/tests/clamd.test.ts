// L'antivirus des documents joints : le protocole INSTREAM parlé à un faux clamd, le verdict, et le
// refus par défaut quand clamd est muet ou répond autre chose.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer, type AddressInfo } from 'node:net';
import { readFileSync } from 'node:fs';
import { SCAN, scanFile, verdictOf } from '../src/lib/server/clamd.ts';

/** Un faux clamd : relit le flux INSTREAM morceau par morceau, et répond selon son contenu. */
const fakeClamd = (answer: (content: Buffer) => string) =>
  new Promise<{ port: number; close: () => void; received: Buffer[] }>((ok) => {
    const received: Buffer[] = [];
    const server = createServer((s) => {
      let buf = Buffer.alloc(0);
      s.on('data', (d: Buffer) => {
        buf = Buffer.concat([buf, d]);
        const cmd = 'zINSTREAM\0';
        if (buf.length < cmd.length) return;
        assert.equal(buf.subarray(0, cmd.length).toString(), cmd);
        let at = cmd.length;
        const parts: Buffer[] = [];
        while (at + 4 <= buf.length) {
          const n = buf.readUInt32BE(at);
          if (n === 0) { const content = Buffer.concat(parts); received.push(content); s.end(`stream: ${answer(content)}\0`); return; }
          if (at + 4 + n > buf.length) return; // morceau incomplet : attendre la suite
          parts.push(buf.subarray(at + 4, at + 4 + n));
          at += 4 + n;
        }
      });
    });
    server.listen(0, '127.0.0.1', () => ok({ port: (server.address() as AddressInfo).port, close: () => server.close(), received }));
  });

const withClamd = async (answer: (c: Buffer) => string, run: (received: Buffer[]) => Promise<void>) => {
  const c = await fakeClamd(answer);
  process.env.CLAMD_HOST = '127.0.0.1';
  process.env.CLAMD_PORT = String(c.port);
  try { await run(c.received); } finally { c.close(); delete process.env.CLAMD_HOST; delete process.env.CLAMD_PORT; }
};

const EICAR = 'X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*';

test('verdict : seul « stream: OK » est sain, tout le reste refuse', () => {
  assert.deepEqual(verdictOf('stream: OK'), { verdict: SCAN.clean, detail: '' });
  assert.deepEqual(verdictOf('stream: Eicar-Test-Signature FOUND'), { verdict: SCAN.infected, detail: 'Eicar-Test-Signature' });
  assert.equal(verdictOf('INSTREAM size limit exceeded. ERROR').verdict, SCAN.unavailable);
  assert.equal(verdictOf('').verdict, SCAN.unavailable);
  assert.equal(verdictOf('stream: OK OK').verdict, SCAN.unavailable);
});

test('analyse : le fichier entier passe, découpé en morceaux, et le verdict revient', async () => {
  await withClamd((c) => (c.includes('EICAR-STANDARD') ? 'Eicar-Test-Signature FOUND' : 'OK'), async (received) => {
    const big = new Uint8Array(200 * 1024).map((_, i) => i % 251);
    assert.equal((await scanFile(big)).verdict, SCAN.clean);
    assert.ok(received[0]?.equals(Buffer.from(big)), 'clamd n’a pas reçu le fichier entier, dans l’ordre');
    const infected = await scanFile(new TextEncoder().encode(EICAR));
    assert.deepEqual(infected, { verdict: SCAN.infected, detail: 'Eicar-Test-Signature' });
  });
});

test('analyse : clamd absent ou non configuré vaut « indisponible », jamais « sain »', async () => {
  delete process.env.CLAMD_HOST;
  assert.equal((await scanFile(new Uint8Array([1]))).verdict, SCAN.unavailable);
  process.env.CLAMD_HOST = '127.0.0.1';
  process.env.CLAMD_PORT = '1'; // personne n'écoute
  try { assert.equal((await scanFile(new Uint8Array([1]))).verdict, SCAN.unavailable); }
  finally { delete process.env.CLAMD_HOST; delete process.env.CLAMD_PORT; }
});

test('commande : l’antivirus passe AVANT l’envoi, et un refus comme une panne arrêtent tout', () => {
  const src = readFileSync(new URL('../src/routes/[[lang=lang]]/order/+page.server.ts', import.meta.url), 'utf8');
  const scan = src.indexOf('const scan = await scanOrderFiles(o.files, ref);');
  const infected = src.indexOf('if (scan.verdict === SCAN.infected) return fail(');
  const notClean = src.indexOf('if (scan.verdict !== SCAN.clean) return fail(');
  const send = src.indexOf('await sendOrder(');
  assert.ok(scan > 0 && infected > scan && notClean > infected && send > notClean, 'un document part sans analyse, ou malgré elle');
});
