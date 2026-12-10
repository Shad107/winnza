/**
 * L'envoi de courriel du site, commun au formulaire de contact et à la commande. Les identifiants SMTP
 * vivent dans l'environnement du serveur (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO) ; le
 * code ne connaît que leurs noms.
 */
import nodemailer from 'nodemailer';

export interface SiteMail { replyTo: string; subject: string; text: string }

/** Envoie un message à Olivier. Rend false si le serveur n'est pas configuré pour envoyer. */
export const sendToOwner = async (m: SiteMail): Promise<boolean> => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) return false;
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT ?? 587), secure: false, requireTLS: true, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  await transport.sendMail({ from: `Winnza <${SMTP_USER}>`, to: CONTACT_TO, ...m });
  return true;
};
