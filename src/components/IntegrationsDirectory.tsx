'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, ArrowUpRight, X } from 'lucide-react';
import { INTEGRATION_CATEGORIES, INTEGRATIONS } from '@/data/integrations';

export function IntegrationsDirectory() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCat = searchParams.get('category') || 'All';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCat);

  const syncUrl = (nextQ: string, nextCat: string) => {
    const params = new URLSearchParams();
    if (nextQ.trim()) params.set('q', nextQ.trim());
    if (nextCat && nextCat !== 'All') params.set('category', nextCat);
    const qs = params.toString();
    router.replace(qs ? `/integrations?${qs}` : '/integrations', { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INTEGRATIONS.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [query, category]);

  return (
    <div>
      {/* Search Bar */}
      <div className="max-w-[640px] mx-auto mb-10">
        <div className="relative flex items-center">
          <Search className="w-5 h-5 text-[var(--muted)] absolute left-5 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              syncUrl(e.target.value, category);
            }}
            placeholder="Search integrations (e.g. HubSpot, Slack, Stripe, Postgres)..."
            aria-label="Search integrations"
            className="w-full h-[60px] pl-13 pr-12 rounded-full bg-[var(--card)] border border-[var(--brass-border)] text-[16px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--brass)] shadow-[var(--shadow-sm)] transition-colors"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery('');
                syncUrl('', category);
              }}
              className="absolute right-4 p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <p className="mt-3 text-center text-[13px] text-[var(--muted)]">
          Showing {filtered.length} out of {INTEGRATIONS.length}+ production connectors
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Category Sidebar */}
        <aside className="lg:col-span-3 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
          {INTEGRATION_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  syncUrl(query, cat);
                }}
                className={`px-3.5 py-2 rounded-[10px] text-left text-[14px] whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--brass-soft)] text-[var(--brass)] font-semibold'
                    : 'text-[var(--ink-2)] hover:bg-[var(--card)] hover:text-[var(--ink)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </aside>

        {/* Cards Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-12 text-center">
              <p className="text-[17px] font-medium text-[var(--ink)]">
                No connectors matched &ldquo;{query}&rdquo;
              </p>
              <p className="mt-2 text-[14.5px] text-[var(--muted)]">
                We can also build custom HTTP / GraphQL n8n nodes for any internal API.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                  syncUrl('', 'All');
                }}
                className="mt-5 px-5 py-2.5 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14px] font-medium cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((item) => (
                <Link
                  key={item.slug}
                  href={`/integrations/${item.slug}`}
                  className="group rounded-[16px] bg-[var(--card)] border border-[var(--line)] p-5 hover:border-[var(--line-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--brass)]">
                        {item.category}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--ink)] transition-colors" />
                    </div>
                    <h2 className="font-sans text-[17px] font-semibold text-[var(--ink)]">{item.name}</h2>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--muted)] line-clamp-2">
                      {item.shortDesc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
