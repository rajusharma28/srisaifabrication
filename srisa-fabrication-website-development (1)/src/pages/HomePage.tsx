import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  Award,
  PencilRuler,
  ShieldCheck,
  Wrench,
  Smile,
  Clock,
  X,
  ZoomIn,
} from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl, buildServiceWhatsAppMessage } from '../config/business';
import {
  SERVICE_CATEGORIES,
  POPULAR_SERVICES,
  GALLERY_ITEMS,
  GalleryItem,
} from '../data/services';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Award,
    title: 'Quality Workmanship',
    description: 'Accurate alignment, neat finishing, and clean installation on every job.',
  },
  {
    icon: PencilRuler,
    title: 'Custom Designs',
    description: 'Tailored dimensions and styles built to match your home or commercial layout.',
  },
  {
    icon: ShieldCheck,
    title: 'Durable Materials',
    description: 'Extruded aluminium sections, seasoned timber, and tested mild steel hardware.',
  },
  {
    icon: Wrench,
    title: 'Professional Installation',
    description: 'Proper fitting by skilled technicians to ensure long-term structural stability.',
  },
  {
    icon: Smile,
    title: 'Customer Satisfaction',
    description: 'Clear communication from initial measurements to final work handover.',
  },
  {
    icon: Clock,
    title: 'Reliable Service',
    description: 'Consistent support for new installations, upgrades, and ongoing repair work.',
  },
];

const WORK_STEPS = [
  {
    step: '01',
    title: 'Contact Us',
    description: 'Tell us what work you need via phone call or WhatsApp message.',
  },
  {
    step: '02',
    title: 'Discuss Requirements',
    description: 'Share your design ideas, rough measurements, or reference photographs.',
  },
  {
    step: '03',
    title: 'Get a Quotation',
    description: 'Review material options, scope of work, and clear project pricing.',
  },
  {
    step: '04',
    title: 'Complete the Work',
    description: 'Schedule the agreed fabrication, on-site installation, or delivery.',
  },
];

export function HomePage() {
  const [, setLocation] = useLocation();
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [popularLimit, setPopularLimit] = useState<number>(8);

  useEffect(() => {
    document.title = 'SRISAI FABRICATION — Aluminium, Furniture & Fabrication Solutions';
  }, []);

  const visiblePopular = POPULAR_SERVICES.slice(0, popularLimit);

  return (
    <div className="bg-white text-[#222222]">
      {/* SECTION 1: HERO */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#0756b8]">
              {BUSINESS_CONFIG.tagline}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-[#082b65] sm:text-5xl">
              Aluminium, Furniture &amp; Fabrication Solutions.
            </h1>
            <p className="mt-5 text-lg font-medium leading-relaxed text-[#222222]">
              Strong, Stylish and Long-Lasting Solutions for Your Home, Office and Commercial
              Spaces.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Discover quality aluminium work, customized furniture and professional fabrication
              solutions with {BUSINESS_CONFIG.name}.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setLocation('/services')}
                className="inline-flex items-center gap-2 rounded-md bg-[#0756b8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#123b7a] whitespace-nowrap"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={buildWhatsAppUrl(
                  'Hello SRISA FABRICATION, I would like to enquire about aluminium, furniture, or fabrication services.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#082b65] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0756b8] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={BUSINESS_CONFIG.telHref}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#0756b8] bg-[#eaf3ff] px-4 py-2.5 text-sm font-semibold text-[#082b65] transition-colors hover:bg-[#dbeafe] whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#0756b8]" />
                <span>Call: {BUSINESS_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-lg">
              <img
                src="https://images.pexels.com/photos/13600834/pexels-photo-13600834.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                alt="Modern residential interior showcasing slim aluminium sliding doors and daylight windows"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MAIN SERVICE CATEGORIES */}
      <section className="bg-[#f5f7fa] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#082b65] sm:text-4xl">
              Our Main Services
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Select a category below to explore complete sub-services and request a WhatsApp
              quotation.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {SERVICE_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="overflow-hidden bg-slate-100">
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-[#082b65]">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {category.description}
                  </p>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setLocation(`/services?category=${category.id}`)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0756b8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#123b7a]"
                    >
                      <span>{category.buttonLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: POPULAR SERVICES */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-[#082b65] sm:text-4xl">
                Popular Services
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Direct WhatsApp enquiries and detailed specifications for frequently requested
                work.
              </p>
            </div>
            {popularLimit < POPULAR_SERVICES.length ? (
              <button
                type="button"
                onClick={() => setPopularLimit(POPULAR_SERVICES.length)}
                className="text-sm font-semibold text-[#0756b8] hover:text-[#123b7a]"
              >
                Show All 12 Services &rarr;
              </button>
            ) : (
              <Link href="/services" className="text-sm font-semibold text-[#0756b8] hover:text-[#123b7a]">
                Browse Full Catalogue &rarr;
              </Link>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visiblePopular.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white"
              >
                <div className="overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-base font-bold text-[#082b65]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setLocation(`/services?category=${item.category}`)}
                      className="rounded border border-slate-300 bg-[#f5f7fa] px-2.5 py-2 text-center text-xs font-semibold text-[#222222] transition-colors hover:border-[#0756b8] hover:text-[#0756b8]"
                    >
                      View Details
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        buildServiceWhatsAppMessage(item.title, item.category)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded bg-[#0756b8] px-2.5 py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-[#123b7a]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE US */}
      <section className="bg-[#eaf3ff] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#082b65] sm:text-4xl">
              Why Choose SRISA FABRICATION?
            </h2>
            <p className="mt-3 text-base text-slate-700">
              {BUSINESS_CONFIG.brandMessage}. Every fitting is executed with focus on durability
              and practicality.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-lg border border-[#0756b8]/15 bg-white p-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#eaf3ff] text-[#0756b8]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#082b65]">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR WORK GALLERY */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-[#082b65] sm:text-4xl">
                Our Work Gallery
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Reference designs illustrating aluminium doors, windows, furniture cabinetry, and
                metalwork options. Click any image to inspect closely.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-md border border-[#0756b8] px-4 py-2 text-sm font-semibold text-[#0756b8] transition-colors hover:bg-[#eaf3ff]"
            >
              <span>View Gallery &amp; Categories</span>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_ITEMS.map((item) => {
              const isPortrait = item.image.includes('h=1200&w=800');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedGalleryItem(item)}
                  className="group overflow-hidden rounded-lg border border-slate-200 bg-[#f5f7fa] text-left transition-shadow hover:shadow-md"
                >
                  <div className="relative overflow-hidden bg-slate-200">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                        isPortrait ? 'aspect-[4/3]' : 'aspect-[4/3]'
                      }`}
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#082b65] shadow">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-3.5">
                    <span className="block text-xs font-semibold text-[#0756b8]">
                      {item.category}
                    </span>
                    <span className="mt-0.5 block font-display text-sm font-bold text-[#082b65]">
                      {item.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW WE WORK */}
      <section className="bg-[#f5f7fa] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#082b65] sm:text-4xl">
              How We Work
            </h2>
            <p className="mt-2 text-base text-slate-600">
              A clear, straightforward process from initial call or WhatsApp inquiry through
              installation.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORK_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-slate-200 bg-white p-6"
              >
                <span className="inline-block rounded bg-[#eaf3ff] px-2.5 py-1 font-display text-sm font-bold text-[#0756b8]">
                  Step {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#082b65]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: CUSTOMER CTA */}
      <section className="border-t border-[#0756b8]/15 bg-[#eaf3ff] py-16 text-[#082b65] lg:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#082b65] sm:text-4xl">
            Looking for Quality Aluminium, Furniture or Fabrication Work?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-700 sm:text-lg">
            Tell us about your requirements. We are ready to discuss your project at{' '}
            {BUSINESS_CONFIG.address}.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={buildWhatsAppUrl(
                'Hello SRISA FABRICATION, I would like to discuss my upcoming aluminium, furniture, or fabrication work.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#0756b8] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#123b7a]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Us Now</span>
            </a>

            <a
              href={BUSINESS_CONFIG.telHref}
              className="inline-flex items-center gap-2 rounded-md border border-[#0756b8] bg-white px-6 py-3.5 text-sm font-semibold text-[#082b65] transition-colors hover:bg-slate-50"
            >
              <Phone className="h-4 w-4 text-[#0756b8]" />
              <span>Call {BUSINESS_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {selectedGalleryItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4"
          onClick={() => setSelectedGalleryItem(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
              <div>
                <p className="text-xs font-semibold text-[#0756b8]">
                  {selectedGalleryItem.category}
                </p>
                <h3 className="font-display text-base font-bold text-[#082b65]">
                  {selectedGalleryItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGalleryItem(null)}
                aria-label="Close gallery view"
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-slate-100">
              <img
                src={selectedGalleryItem.image}
                alt={selectedGalleryItem.imageAlt}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-3">
              <p className="text-xs text-slate-500">Illustrative reference design.</p>
              <a
                href={buildWhatsAppUrl(
                  `Hello SRISA FABRICATION, I saw the ${selectedGalleryItem.title} reference and would like to enquire.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-[#0756b8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#123b7a]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
