import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Search, ArrowRight, Calendar } from 'lucide-react';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '../data/articles';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Articles');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.title = 'Blog — SRISA FABRICATION';
  }, []);

  const filtered = BLOG_ARTICLES.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All Articles' || article.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      article.title.toLowerCase().includes(query) ||
      article.excerpt.toLowerCase().includes(query) ||
      article.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="bg-white text-[#222222]">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-[#f5f7fa] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-[#082b65] sm:text-5xl">
            Home &amp; Commercial Design Guides
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Practical guides covering aluminium windows, sliding doors, custom furniture, wardrobes,
            and fabrication maintenance.
          </p>

          {/* Search & Filter Controls */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by topic..."
                aria-label="Search blog articles"
                className="w-full rounded-md border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-[#222222] outline-none focus:border-[#0756b8] focus:ring-2 focus:ring-[#0756b8]/15"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#0756b8] text-white'
                        : 'border border-slate-200 bg-white text-[#222222] hover:border-[#0756b8] hover:text-[#0756b8]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-[#f5f7fa] p-10 text-center">
              <p className="font-display text-lg font-bold text-[#082b65]">
                No articles match your search criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Articles');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-md bg-[#0756b8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#123b7a]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <article
                  key={post.slug}
                  className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-shadow hover:shadow-md"
                >
                  <Link href={`/blog/${post.slug}`} className="overflow-hidden bg-slate-100">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#0756b8]">{post.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {post.date}
                      </span>
                    </div>
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="mt-2 font-display text-lg font-bold text-[#082b65] hover:text-[#0756b8]">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {post.excerpt}
                    </p>
                    <div className="mt-5 border-t border-slate-100 pt-3">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0756b8] hover:text-[#123b7a]"
                      >
                        <span>Read More</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
