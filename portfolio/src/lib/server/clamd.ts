/**
 * L'analyse antivirus des documents joints à une commande, par clamd (ClamAV), avant qu'ils partent vers
 * isno.fr. Protocole INSTREAM de clamd, sur TCP : la commande, puis le fichier en morceaux préfixés de
 * leur longueur (4 octets, gros-boutiste), puis un morceau de longueur nulle. clamd répond
 * « stream: OK » ou « stream: <signature> FOUND ».
 *
 * Refus par défaut : une réponse inattendue, une erreur ou un clamd muet ne valent JAMAIS « sain ».
 * Adresse : CLAMD_HOST (et CLAMD_PORT, 3310 par défaut) dans l'environnement.
 */
import { connect } from 'node:net';

export const SCAN = { clean: 'clean', infected: 'infected', unavailable: 'unavailable' } as const;
export type ScanVerdict = (typeof SCAN)[keyof typeof SCAN];
export interface ScanResult { verdict: ScanVerdict; detail: string }

const CHUNK = 64 * 1024;
const TIMEOUT_MS = 60_000;

/** Envoie une commande à clamd et rend sa réponse entière (terminée par un octet nul). */
const talk = (command: string, payload?: Uint8Array): Promise<string> =>
  new Promise((resolve, reject) => {
    const host = process.env.CLAMD_HOST;
    if (!host) { reject(new Error('CLAMD_HOST absent')); return; }
    const socket = connect({ host, port: Number(process.env.CLAMD_PORT ?? 3310) });
    const answer: Buffer[] = [];
    socket.setTimeout(TIMEOUT_MS, () => socket.destroy(new Error('clamd ne répond pas')));
    socket.on('data', (d: Buffer | string) => answer.push(typeof d === 'string' ? Buffer.from(d) : d));
    socket.on('error', reject);
    socket.on('close', () => resolve(Buffer.concat(answer).toString('utf8').replace(/\0+$/, '').trim()));
    socket.on('connect', () => {
      socket.write(`z${command}\0`);
      if (payload) {
        for (let at = 0; at < payload.length; at += CHUNK) {
          const part = payload.subarray(at, at + CHUNK);
          const size = Buffer.alloc(4);
          size.writeUInt32BE(part.length);
          socket.write(size);
          socket.write(part);
        }
        socket.write(Buffer.alloc(4)); // longueur nulle : fin du flux
      }
    });
  });

/** PURE : le verdict d'une réponse de clamd à INSTREAM. Seul « stream: OK » exact est sain. */
export const verdictOf = (answer: string): ScanResult => {
  if (answer === 'stream: OK') return { verdict: SCAN.clean, detail: '' };
  const found = answer.match(/^stream: (.+) FOUND$/);
  if (found) return { verdict: SCAN.infected, detail: found[1] ?? '' };
  return { verdict: SCAN.unavailable, detail: answer || 'réponse vide' };
};

/** Analyse un fichier. Une panne de clamd rend `unavailable`, jamais `clean`. */
export const scanFile = async (bytes: Uint8Array): Promise<ScanResult> => {
  try {
    return verdictOf(await talk('INSTREAM', bytes));
  } catch (e) {
    return { verdict: SCAN.unavailable, detail: (e as Error).message };
  }
};

/** La version du moteur et des signatures (« ClamAV 1.5.5/27480/... »), pour la dire dans l'admin. */
export const clamdVersion = async (): Promise<string | null> => {
  try {
    const v = await talk('VERSION');
    return v.startsWith('ClamAV ') ? v : null;
  } catch {
    return null;
  }
};
