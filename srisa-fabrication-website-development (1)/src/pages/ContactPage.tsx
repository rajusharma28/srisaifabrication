import { useEffect } from 'react';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { ContactEnquiryForm } from '../components/ContactEnquiryForm';

export function ContactPage() {
  useEffect(() => {
    document.title = 'Contact Us — SRISA FABRICATION';
  }, []);

  return (
    <div className="bg-white text-[#222222]">
      {/* Page Hero */}
      <section className="border-b border-slate-200 bg-[#f5f7fa] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-[#082b65] sm:text-5xl">
            Let&apos;s Discuss Your Project.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Contact {BUSINESS_CONFIG.name} for aluminium, furniture and fabrication work.
          </p>
        </div>
      </section>

      {/* Form + Business Contact Info */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details Side */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-[#f5f7fa] p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#082b65]">
                {BUSINESS_CONFIG.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#0756b8]">{BUSINESS_CONFIG.tagline}</p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white text-[#0756b8] shadow-xs">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase text-slate-500">Phone</div>
                    <a
                      href={BUSINESS_CONFIG.telHref}
                      className="text-base font-bold text-[#082b65] hover:text-[#0756b8]"
                    >
                      {BUSINESS_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white text-[#0756b8] shadow-xs">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase text-slate-500">WhatsApp</div>
                    <a
                      href={buildWhatsAppUrl(
                        'Hello SRISA FABRICATION, I would like to discuss my project.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-[#082b65] hover:text-[#0756b8]"
                    >
                      {BUSINESS_CONFIG.phoneFull}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white text-[#0756b8] shadow-xs">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase text-slate-500">Location</div>
                    <p className="text-sm font-medium text-[#222222]">{BUSINESS_CONFIG.address}</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={BUSINESS_CONFIG.telHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0756b8] bg-white px-4 py-2.5 text-sm font-semibold text-[#082b65] hover:bg-[#eaf3ff]"
                >
                  <Phone className="h-4 w-4 text-[#0756b8]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello SRISA FABRICATION, I would like to request details for aluminium/furniture/fabrication work.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0756b8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#123b7a]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Map Location Frame */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#eaf3ff] p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#082b65]">
                <MapPin className="h-4 w-4 text-[#0756b8]" />
                <span>Service Area Location</span>
              </div>
              <p className="mt-2 text-sm text-slate-700">
                {BUSINESS_CONFIG.address}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Call or message on WhatsApp to confirm site visit scheduling and directions.
              </p>
            </div>
          </div>

          {/* Enquiry Form Side */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#082b65]">
              Send Project Enquiry on WhatsApp
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Fill out the short form below to launch a pre-filled WhatsApp message directly with
              our team.
            </p>
            <div className="mt-6">
              <ContactEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
