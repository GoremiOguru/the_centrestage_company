/**
 * Goremi: set Naomi's approved HTTPS checkout URL below before taking orders.
 * All four purchase buttons on the "Make Your Work Impossible to Ignore" sales
 * page use this single setting.
 *
 * When empty, clicking any purchase button opens the honest preorder preview
 * dialog and takes no payment.
 */
export const TOOLKIT_CONFIG = {
  checkoutUrl: 'https://nestuge.com/pdfguide',
};

declare global {
  interface Window {
    CENTRESTAGE_CONFIG?: {
      checkoutUrl?: string;
    };
  }
}

export function getApprovedCheckoutUrl(): string | null {
  const candidate =
    TOOLKIT_CONFIG.checkoutUrl.trim() ||
    (typeof window !== 'undefined'
      ? window.CENTRESTAGE_CONFIG?.checkoutUrl?.trim() || ''
      : '');

  if (!candidate) return null;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch {
    return null;
  }

  return null;
}
