import { useState, FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';

const SERVICE_OPTIONS = [
  'Aluminium Work',
  'Aluminium Doors',
  'Aluminium Windows',
  'Sliding Doors',
  'False Ceiling',
  'Furniture Work',
  'Sofa Work',
  'Wardrobe Work',
  'Kitchen Cabinets',
  'TV Units',
  'Fabrication Work',
  'Metal Gates',
  'Grills',
  'Railings',
  'Shed & Roofing',
  'Custom Work',
];

export function ContactEnquiryForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    const cleanName = fullName.trim();
    const cleanPhone = phone.replace(/\D/g, '');

    if (!cleanName) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    const lines = [
      `Hello SRISA FABRICATION,`,
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Interested Service: ${service}`,
      location.trim() ? `Location: ${location.trim()}` : '',
      message.trim() ? `Message: ${message.trim()}` : '',
    ].filter(Boolean);

    const whatsappUrl = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedNotice(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700"
        >
          {error}
        </div>
      )}

      {submittedNotice && (
        <div
          role="status"
          className="rounded-md border border-[#0756b8]/30 bg-[#eaf3ff] px-3.5 py-2.5 text-sm font-medium text-[#082b65]"
        >
          Opening WhatsApp with your project enquiry details.
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="full-name" className="mb-1 block text-sm font-medium text-[#222222]">
            Full Name *
          </label>
          <input
            id="full-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#222222] outline-none focus:border-[#0756b8] focus:ring-2 focus:ring-[#0756b8]/15"
            required
          />
        </div>

        <div>
          <label htmlFor="phone-number" className="mb-1 block text-sm font-medium text-[#222222]">
            Phone Number *
          </label>
          <input
            id="phone-number"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#222222] outline-none focus:border-[#0756b8] focus:ring-2 focus:ring-[#0756b8]/15"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="select-service" className="mb-1 block text-sm font-medium text-[#222222]">
            Select Service *
          </label>
          <select
            id="select-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#222222] outline-none focus:border-[#0756b8] focus:ring-2 focus:ring-[#0756b8]/15"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="site-location" className="mb-1 block text-sm font-medium text-[#222222]">
            Location
          </label>
          <input
            id="site-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Area or landmark"
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#222222] outline-none focus:border-[#0756b8] focus:ring-2 focus:ring-[#0756b8]/15"
          />
        </div>
      </div>

      <div>
        <label htmlFor="project-message" className="mb-1 block text-sm font-medium text-[#222222]">
          Message
        </label>
        <textarea
          id="project-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about measurements, door/window count, furniture type, or fabrication requirements."
          className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#222222] outline-none focus:border-[#0756b8] focus:ring-2 focus:ring-[#0756b8]/15"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0756b8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123b7a] sm:w-auto"
      >
        <MessageCircle className="h-4 w-4" />
        <span>Send Enquiry on WhatsApp</span>
      </button>
    </form>
  );
}
