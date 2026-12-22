/**
 * Generates a secure ref code: SS- + 5 chars from A-Z2-9 (no confusables)
 * Confusables excluded: 0, 1, i, l, o
 */
export const generateRef = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = 'SS-';
  for (let i = 0; i < 5; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
};

/**
 * Builds a WhatsApp message URL with the given data
 */
export const buildWhatsAppUrl = (params: {
  phone: string;
  message: string;
  ref?: string;
}): string => {
  const encodedMessage = encodeURIComponent(params.message);
  const baseUrl = `https://wa.me/${params.phone.replace(/[^0-9]/g, '')}`;

  let url = baseUrl;

  // Add ref if provided
  if (params.ref) {
    url += `?ref=${params.ref}`;
  }

  // Add message if provided
  if (encodedMessage) {
    if (!url.includes('?')) {
      url += '?';
    } else {
      url += '&';
    }
    url += `text=${encodedMessage}`;
  }

  return url;
};

export default function openWhatsApp(
  phone: string,
  message: string,
  ref?: string
): string {
  const url = buildWhatsAppUrl({ phone, message, ref });
  const refCode = ref || generateRef();

  // Fire-and-forget: open new tab
  const win = window.open(url, '_blank');

  // If window didn't open (popup blocked), show fallback
  if (!win) {
    // Create a temporary link for fallback
    const fallbackLink = document.createElement('a');
    fallbackLink.href = url;
    fallbackLink.rel = 'noopener noreferrer';
    fallbackLink.target = '_blank';
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    document.body.removeChild(fallbackLink);
  }

  // Clean up ref code for tracking
  return refCode;
}