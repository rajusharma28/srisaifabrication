import { useEffect } from 'react';
import { Link } from 'wouter';
import { MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { SERVICE_CATEGORIES } from '../data/services';

const CORE_VALUES = [
  'Quality',
  'Trust',
  'Reliability',
  'Creativity',
  'Customer Satisfaction',
];

export function AboutPage() {
  useEffect(() => {
    document.title = 'About Us — SRISA FABRICATION';
  }, []);

  return (
    <div className="bg-white text-[#222222]">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-[#f5f7fa]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#0756b8]">
              About {BUSINESS_CONFIG.name}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-[#082b65] sm:text-5xl">
              Quality Work. Modern Designs. Reliable Solutions.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              {BUSINESS_CONFIG.name} provides aluminium work, furniture solutions and custom
              fabrication services for residential and commercial spaces. Our focus is on quality
              workmanship, practical designs and customer satisfaction.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-md bg-[#0756b8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123b7a]"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Hello SRISA FABRICATION, I would like to discuss my project requirement.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#0756b8] bg-white px-5 py-3 text-sm font-semibold text-[#082b65] transition-colors hover:bg-[#eaf3ff]"
              >
                <MessageCircle className="h-4 w-4 text-[#0756b8]" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
              <img
                src="https://images.pexels.com/photos/29224609/pexels-photo-29224609.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                alt="Metal fabrication artisan working with structural steel sections in workshop"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-[#f5f7fa] p-8">
              <h2 className="font-display text-2xl font-bold text-[#082b65]">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                To provide strong, stylish and durable aluminium, furniture and fabrication
                solutions with a focus on quality and customer needs.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-[#f5f7fa] p-8">
              <h2 className="font-display text-2xl font-bold text-[#082b65]">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                To become a trusted choice for aluminium, furniture and custom fabrication
                services.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-12 rounded-xl border border-[#0756b8]/15 bg-[#eaf3ff] p-8">
            <h2 className="font-display text-2xl font-bold text-[#082b65]">Our Values</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-5">
              {CORE_VALUES.map((val) => (
                <div
                  key={val}
                  className="flex items-center gap-2.5 rounded-md bg-white px-4 py-3 font-display text-sm font-bold text-[#082b65] shadow-xs"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0756b8]" />
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Customers Choose Us + Categories Overview */}
      <section className="border-t border-slate-200 bg-[#f5f7fa] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#082b65]">
              Why Customers Choose Us
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Complete aluminium fitting, custom furniture woodworking, and structural steel
              fabrication coordinated under one roof at {BUSINESS_CONFIG.address}.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {SERVICE_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-6"
              >
                <h3 className="font-display text-xl font-bold text-[#082b65]">{cat.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {cat.description}
                </p>
                <Link
                  href={`/services?category=${cat.id}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0756b8] hover:text-[#123b7a]"
                >
                  <span>Explore {cat.shortTitle} Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[#0756b8]/15 bg-[#eaf3ff] py-16 text-[#082b65]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#082b65]">Have a Project in Mind?</h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-slate-700">
            Reach out to discuss dimensions, finishes, and quotation options for your property.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-md border border-[#0756b8] bg-white px-6 py-3 text-sm font-semibold text-[#082b65] hover:bg-slate-50"
            >
              Contact Us
            </Link>
            <a
              href={buildWhatsAppUrl(
                'Hello SRISA FABRICATION, I have a project inquiry and would like to connect.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#0756b8] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123b7a]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
