/** Ce que le formulaire de contact peut répondre. Partagé entre le serveur et la page. */
export const CONTACT_RESULT = { sent: 'sent', invalid: 'invalid', failed: 'failed', filesRefused: 'files-refused' } as const;
export type ContactResult = (typeof CONTACT_RESULT)[keyof typeof CONTACT_RESULT];
