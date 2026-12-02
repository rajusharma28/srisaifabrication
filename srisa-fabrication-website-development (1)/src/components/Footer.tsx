import { useState } from 'react';
import { Link } from 'wouter';
import { Phone, MessageCircle, MapPin, Globe, Share2, Video, X } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { BrandMark } from './BrandMark';

export function Footer() {
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="border-t-4 border-[#0756b8] bg-[#0f172a] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/">
              <BrandMark light />
            </Link>
            <p className="text-sm font-semibold text-[#eaf3ff]">{BUSINESS_CONFIG.tagline}</p>
            <p className="text-sm leading-relaxed text-slate-300">
              {BUSINESS_CONFIG.brandMessage}. Providing reliable aluminium work, custom interior
              furniture, and structural metal fabrication.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BUSINESS_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SRISA FABRICATION Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-[#0756b8]"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SRISA FABRICATION Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-[#0756b8]"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SRISA FABRICATION YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-[#0756b8]"
              >
                <Video className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#eaf3ff]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#eaf3ff]">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <Link href="/services?category=aluminium" className="hover:text-white">
                  Aluminium Work
                </Link>
              </li>
              <li>
                <Link href="/services?category=furniture" className="hover:text-white">
                  Furniture Work
                </Link>
              </li>
              <li>
                <Link href="/services?category=fabrication" className="hover:text-white">
                  Fabrication Work
                </Link>
              </li>
              <li>
                <Link href="/services?category=aluminium" className="hover:text-white">
                  Sliding Doors & Windows
                </Link>
              </li>
              <li>
                <Link href="/services?category=aluminium" className="hover:text-white">
                  False Ceiling & Wardrobes
                </Link>
              </li>
              <li>
                <Link href="/services?category=fabrication" className="hover:text-white">
                  Metal Gates & Railings
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#eaf3ff]">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#93c5fd]" />
                <a href={BUSINESS_CONFIG.telHref} className="hover:text-white">
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#93c5fd]" />
                <a
                  href={buildWhatsAppUrl(
                    'Hello SRISA FABRICATION, I would like to request details for my project.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {BUSINESS_CONFIG.phoneFull}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#93c5fd]" />
                <span>{BUSINESS_CONFIG.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-slate-300 sm:flex-row">
          <p>© 2026 {BUSINESS_CONFIG.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPolicyModal('privacy')}
              className="hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal('terms')}
              className="hover:text-white"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Policy / Terms Drawer Modal */}
      {policyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white p-6 text-[#222222] shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h4 className="text-lg font-bold text-[#082b65]">
                {policyModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h4>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                aria-label="Close modal"
                className="rounded p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              {policyModal === 'privacy' ? (
                <>
                  <p>
                    {BUSINESS_CONFIG.name} collects your name, contact phone number, project
                    requirements, and site location solely to respond to customer enquiries sent
                    via WhatsApp or phone call.
                  </p>
                  <p>We do not sell or share personal details with outside third parties.</p>
                </>
              ) : (
                <>
                  <p>
                    All custom aluminium work, wooden furniture cabinetry, and metal fabrication
                    orders are fabricated according to measurements and material specifications
                    confirmed during enquiry discussion.
                  </p>
                  <p>
                    Final quotations depend on chosen material thickness, hardware selection, and
                    site measurements.
                  </p>
                </>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="rounded-md bg-[#0756b8] px-4 py-2 text-sm font-medium text-white hover:bg-[#123b7a]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
