// Common misspellings of popular email domains. A typo here means the guide is
// sent to an address the visitor does not own.
const DOMAIN_TYPOS: Record<string, string> = {
  'gmal.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmil.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gmail.cm': 'gmail.com',
  'hotmal.com': 'hotmail.com',
  'hotmial.com': 'hotmail.com',
  'hotmail.con': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outlook.con': 'outlook.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'yahoo.con': 'yahoo.com',
};

/** Returns the corrected address, or null when the domain looks fine. */
export function suggestEmailCorrection(email: string): string | null {
  const [local, domain, ...rest] = email.trim().split('@');
  if (!local || !domain || rest.length) return null;
  const corrected = DOMAIN_TYPOS[domain.toLowerCase()];
  return corrected ? `${local}@${corrected}` : null;
}
