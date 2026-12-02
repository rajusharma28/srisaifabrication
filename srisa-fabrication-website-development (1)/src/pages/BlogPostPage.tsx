import { useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, Calendar, MessageCircle, Phone } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/articles';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';

export function BlogPostPage({ slug }: { slug: string }) {
  const article = BLOG_ARTICLES.find((a) => a.slug === slug) || BLOG_ARTICLES[0];
  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  useEffect(() => {
    document.title = `${article.title} — SRISA FABRICATION`;
    window.scrollTo(0, 0);
  }, [article.title]);

  return (
    <div className="bg-white text-[#222222]">
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0756b8] hover:text-[#123b7a]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Blog</span>
        </Link>

        <header className="mt-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0756b8]">
            {article.category}
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-[#082b65] sm:text-4xl">
            {article.title}
          </h1>
          <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {article.date}
            </span>
            <span>{article.readTime}</span>
          </div>
        </header>

        <div className="mt-7 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
          <img
            src={article.image}
            alt={article.imageAlt}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
          <p className="font-medium text-[#222222]">{article.excerpt}</p>
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Service Enquiry Box */}
        <div className="mt-10 rounded-xl border border-[#0756b8]/20 bg-[#eaf3ff] p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#082b65]">
            Interested in {article.category}?
          </h2>
          <p className="mt-2 text-sm text-slate-700">
            Share your dimensions or site location with {BUSINESS_CONFIG.name} for clear options
            and pricing.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(
                `Hello SRISA FABRICATION, I read your article "${article.title}" and would like details and a quotation.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#0756b8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#123b7a]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire on WhatsApp</span>
            </a>
            <a
              href={BUSINESS_CONFIG.telHref}
              className="inline-flex items-center gap-2 rounded-md border border-[#0756b8] bg-white px-5 py-2.5 text-sm font-semibold text-[#082b65] hover:bg-slate-50"
            >
              <Phone className="h-4 w-4 text-[#0756b8]" />
              <span>Call {BUSINESS_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="border-t border-slate-200 bg-[#f5f7fa] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#082b65]">Related Guides</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="overflow-hidden rounded-lg border border-slate-200 bg-white transition-shadow hover:shadow-md"
              >
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-4">
                  <span className="text-xs font-semibold text-[#0756b8]">{post.category}</span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#082b65]">
                    {post.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
