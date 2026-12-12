/**
 * One place decides which number the site's WhatsApp links dial: the dashboard
 * field contactInfo.whatsapp. Nothing else feeds it, so an empty field means the
 * site shows no WhatsApp link at all rather than a number nobody set.
 */
type WhatsappSource = {
  contactInfo?: { whatsapp?: string };
};

export function whatsappNumber(source?: WhatsappSource | null): string {
  return (source?.contactInfo?.whatsapp || '').trim();
}

export function whatsappHref(source?: WhatsappSource | null): string {
  const number = whatsappNumber(source);
  if (!number) return '';
  if (number.startsWith('http')) return number;
  const digits = number.replace(/[^0-9]/g, '');
  return digits ? `https://wa.me/${digits}` : '';
}
