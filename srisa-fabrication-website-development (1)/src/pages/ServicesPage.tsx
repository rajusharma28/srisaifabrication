import { useState, useEffect } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, buildServiceWhatsAppMessage } from '../config/business';
import { SERVICE_CATEGORIES, MainCategoryId } from '../data/services';

export function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<MainCategoryId>('aluminium');
  const [expandedGroupId, setExpandedGroupId] = useState<string>('alu-doors');

  // Read optional ?category=... query param on mount & location change
  useEffect(() => {
    document.title = 'Services — SRISA FABRICATION';
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('category') as MainCategoryId | null;
    if (catParam && SERVICE_CATEGORIES.some((c) => c.id === catParam)) {
      setActiveCategory(catParam);
      const targetCat = SERVICE_CATEGORIES.find((c) => c.id === catParam);
      if (targetCat && targetCat.groups.length > 0) {
        setExpandedGroupId(targetCat.groups[0].id);
      }
    }
  }, [window.location.search]);

  const currentCategory =
    SERVICE_CATEGORIES.find((c) => c.id === activeCategory) || SERVICE_CATEGORIES[0];

  function handleSelectCategory(catId: MainCategoryId) {
    setActiveCategory(catId);
    const found = SERVICE_CATEGORIES.find((c) => c.id === catId);
    if (found && found.groups.length > 0) {
      setExpandedGroupId(found.groups[0].id);
    }
    const nextUrl = `/services?category=${catId}`;
    window.history.replaceState(null, '', nextUrl);
  }

  return (
    <div className="bg-white text-[#222222]">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-[#f5f7fa] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-[#082b65] sm:text-5xl">
            Our Services
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Choose one of our three main categories below to explore specialized work options and
            enquire directly on WhatsApp.
          </p>

          {/* 3 Clickable Category Tabs */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SERVICE_CATEGORIES.map((category) => {
              const selected = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleSelectCategory(category.id)}
                  className={`flex flex-col overflow-hidden rounded-xl border text-left transition-all ${
                    selected
                      ? 'border-[#0756b8] bg-white ring-2 ring-[#0756b8]/25 shadow-md'
                      : 'border-slate-200 bg-white hover:border-[#0756b8]/50'
                  }`}
                >
                  <div className="w-full overflow-hidden bg-slate-100">
                    <img
                      src={category.image}
                      alt={category.imageAlt}
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-xl font-bold text-[#082b65]">
                        {category.title}
                      </h2>
                      <span
                        className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                          selected
                            ? 'bg-[#0756b8] text-white'
                            : 'bg-[#eaf3ff] text-[#0756b8]'
                        }`}
                      >
                        {selected ? 'Active' : 'Select'}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {category.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Category Sub-Services Accordion */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0756b8]">
                {currentCategory.tagline}
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#082b65] sm:text-3xl">
                {currentCategory.title} — All Sub-Services
              </h2>
            </div>
            <a
              href={buildWhatsAppUrl(currentCategory.defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#0756b8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#123b7a]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire for {currentCategory.shortTitle}</span>
            </a>
          </div>

          <div className="mt-8 space-y-4">
            {currentCategory.groups.map((group) => {
              const isOpen = expandedGroupId === group.id;
              return (
                <div
                  key={group.id}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedGroupId(isOpen ? '' : group.id)}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors ${
                      isOpen ? 'bg-[#eaf3ff]' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={group.image}
                        alt={group.imageAlt}
                        className="hidden h-14 w-20 rounded border border-slate-200 object-cover sm:block"
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#082b65]">
                          {group.title}
                        </h3>
                        <p className="text-sm text-slate-600">{group.description}</p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#0756b8] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-200 bg-white p-5 sm:p-6">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {group.items.map((subName) => (
                          <div
                            key={subName}
                            className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#f5f7fa] p-4"
                          >
                            <div>
                              <h4 className="font-display text-sm font-bold text-[#082b65]">
                                {subName}
                              </h4>
                              <p className="mt-1 text-xs text-slate-600">
                                Custom fabrication &amp; installation under {group.title}.
                              </p>
                            </div>
                            <a
                              href={buildWhatsAppUrl(
                                buildServiceWhatsAppMessage(subName, currentCategory.id)
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded bg-[#0756b8] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#123b7a]"
                            >
                              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>Enquire on WhatsApp</span>
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
