import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';

export function WhatsAppFloat() {
  const url = buildWhatsAppUrl(
    'Hello SRISA FABRICATION, I would like to discuss my requirement for aluminium, furniture, or fabrication work.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact SRISA FABRICATION on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#0756b8] px-4 py-3 text-sm font-semibold text-white shadow-lg ring-1 ring-white/20 transition-colors hover:bg-[#123b7a]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
