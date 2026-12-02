export const BUSINESS_CONFIG = {
  name: 'SRISA FABRICATION',
  category: 'Aluminium, Furniture & Fabrication Services',
  phoneDisplay: '8329558036',
  phoneFull: '+91 8329558036',
  telHref: 'tel:+918329558036',
  whatsappDigits: '918329558036',
  address: 'Pragati Nagar, Nearby Thakur Vidyalaya',
  tagline: 'Strong • Stylish • Long Lasting',
  brandMessage: 'Quality Work – Our Priority',
  primaryCta: 'Enquire on WhatsApp',
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppMessage(serviceName: string, category?: string): string {
  if (category === 'aluminium' || serviceName.toLowerCase().includes('aluminium') || serviceName.toLowerCase().includes('ceiling') || serviceName.toLowerCase().includes('partition')) {
    return `Hello SRISA FABRICATION, I am interested in ${serviceName}. Please share details and quotation.`;
  }
  if (category === 'furniture' || serviceName.toLowerCase().includes('sofa') || serviceName.toLowerCase().includes('wardrobe') || serviceName.toLowerCase().includes('kitchen') || serviceName.toLowerCase().includes('bed') || serviceName.toLowerCase().includes('tv')) {
    return `Hello SRISA FABRICATION, I am interested in ${serviceName}. Please share details and pricing.`;
  }
  return `Hello SRISA FABRICATION, I am interested in ${serviceName}. Please share details and quotation.`;
}
