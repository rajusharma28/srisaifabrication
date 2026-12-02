import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { ChevronDown, Menu, X, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { SERVICE_CATEGORIES } from '../data/services';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const [location, setLocation] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesDropdownOpen(false);
  }, [location]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
      active ? 'text-[#0756b8] font-semibold' : 'text-[#222222] hover:text-[#0756b8]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <BrandMark />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          <Link href="/" className={navLinkClass(location === '/')}>
            Home
          </Link>
          <Link href="/about" className={navLinkClass(location === '/about')}>
            About Us
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesDropdownOpen((v) => !v)}
              aria-expanded={servicesDropdownOpen}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                location.startsWith('/services')
                  ? 'text-[#0756b8] font-semibold'
                  : 'text-[#222222] hover:text-[#0756b8]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  servicesDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {servicesDropdownOpen && (
              <div className="absolute left-0 top-full mt-2 w-64 rounded-lg border border-slate-200 bg-white p-2 shadow-xl">
                {SERVICE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setLocation(`/services?category=${cat.id}`);
                      setServicesDropdownOpen(false);
                    }}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm font-medium text-[#222222] hover:bg-[#eaf3ff] hover:text-[#0756b8]"
                  >
                    {cat.title}
                    <span className="block text-xs font-normal text-slate-500">
                      {cat.tagline}
                    </span>
                  </button>
                ))}
                <div className="mt-1 border-t border-slate-100 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setLocation('/services');
                      setServicesDropdownOpen(false);
                    }}
                    className="block w-full rounded-md px-3 py-2 text-left text-xs font-semibold text-[#0756b8] hover:bg-[#eaf3ff]"
                  >
                    View All Service Categories
                  </button>
                </div>
              </div>
            )}
          </div>

          <Link href="/blog" className={navLinkClass(location.startsWith('/blog'))}>
            Blog
          </Link>
          <Link href="/contact" className={navLinkClass(location === '/contact')}>
            Contact
          </Link>
        </nav>

        {/* Right Side Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={BUSINESS_CONFIG.telHref}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#0756b8]/30 bg-[#eaf3ff] px-3.5 py-2 text-sm font-semibold text-[#082b65] transition-colors hover:bg-[#dbeafe] whitespace-nowrap shrink-0"
          >
            <Phone className="h-4 w-4 text-[#0756b8]" />
            <span>{BUSINESS_CONFIG.phoneFull}</span>
          </a>
          <a
            href={buildWhatsAppUrl(
              'Hello SRISA FABRICATION, I would like to enquire about your services.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#0756b8] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#123b7a] whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-[#222222] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-5 lg:hidden">
          <div className="flex flex-col space-y-3">
            <Link href="/" className="py-1.5 text-base font-medium text-[#222222]">
              Home
            </Link>
            <Link href="/about" className="py-1.5 text-base font-medium text-[#222222]">
              About Us
            </Link>
            <div className="border-y border-slate-100 py-2">
              <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Services
              </div>
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setLocation(`/services?category=${cat.id}`)}
                  className="block w-full py-1.5 pl-2 text-left text-sm font-medium text-[#082b65]"
                >
                  {cat.title}
                </button>
              ))}
            </div>
            <Link href="/blog" className="py-1.5 text-base font-medium text-[#222222]">
              Blog
            </Link>
            <Link href="/contact" className="py-1.5 text-base font-medium text-[#222222]">
              Contact
            </Link>

            <div className="flex flex-col gap-2.5 pt-3">
              <a
                href={BUSINESS_CONFIG.telHref}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0756b8] bg-[#eaf3ff] px-4 py-2.5 text-sm font-semibold text-[#082b65]"
              >
                <Phone className="h-4 w-4" />
                <span>Call {BUSINESS_CONFIG.phoneFull}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello SRISA FABRICATION, I would like to enquire about your services.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0756b8] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
