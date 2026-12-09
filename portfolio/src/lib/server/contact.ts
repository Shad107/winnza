/**
 * Le formulaire de contact : validation, piège à robots, limite par adresse IP, envoi par SMTP.
 * Les identifiants SMTP vivent dans l'environnement du serveur (SMTP_HOST, SMTP_PORT, SMTP_USER,
 * SMTP_PASS, CONTACT_TO) ; le code ne connaît que leurs noms.
 */
import nodemailer from 'nodemailer';
import { PROJECT_TYPE, PROJECT_TYPE_LABEL, type ProjectType } from '../content.ts';

export { CONTACT_RESULT } from '../contact-result.ts';

export interface ContactInput { name: string; email: string; company: string; type: ProjectType; message: string; trap: string }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const isType = (v: string): v is ProjectType => (Object.values(PROJECT_TYPE) as string[]).includes(v);

export const readContact = (form: FormData): ContactInput => {
  const get = (k: string): string => String(form.get(k) ?? '').trim();
  const type = get('type');
  return { name: get('name'), email: get('email'), company: get('company'), type: isType(type) ? type : PROJECT_TYPE.other, message: get('message'), trap: get('website') };
};

export const isValid = (c: ContactInput): boolean =>
  c.name.length > 1 && c.name.length <= 120 && EMAIL.test(c.email) && c.email.length <= 190 && c.message.length >= 10 && c.message.length <= 5000;

/** Au plus 5 messages par heure et par adresse IP, gardé en mémoire (un seul processus). */
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
export const allowed = (ip: string, now = Date.now()): boolean => {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return false;
  hits.set(ip, [...recent, now]);
  return true;
};

export const sendContact = async (c: ContactInput): Promise<boolean> => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) return false;
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT ?? 587), secure: false, requireTLS: true, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  await transport.sendMail({
    from: `Winnza <${SMTP_USER}>`,
    to: CONTACT_TO,
    replyTo: `${c.name} <${c.email}>`,
    subject: `Winnza : ${PROJECT_TYPE_LABEL[c.type].fr}, ${c.name}${c.company ? ` (${c.company})` : ''}`,
    text: `${c.name} <${c.email}>\n${c.company ? `Entreprise : ${c.company}\n` : ''}Type : ${PROJECT_TYPE_LABEL[c.type].fr}\n\n${c.message}\n`,
  });
  return true;
};
