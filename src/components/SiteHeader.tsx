'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { HIRE_ROLES, RESOURCE_LINKS } from '@/data/navigation';

interface SiteHeaderProps {
  variant?: 'home' | 'site';
}

export function SiteHeader({ variant = 'site' }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'roles' | 'resources' | null>(null);
  const [mobileSection, setMobileSection] = useState<'roles' | 'resources' | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isHome = variant === 'home';

  return (
    <>
      <header
        ref={navRef}
        className={
          isHome
            ? `fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
                scrolled ? 'pt-3 px-4' : 'px-0'
              }`
            : 'fixed top-4 left-0 right-0 z-[60] px-4'
        }
      >
        <div
          className={
            isHome
              ? `mx-auto flex items-center justify-between transition-all duration-300 ${
                  scrolled
                    ? 'max-w-[1184px] h-[60px] px-5 rounded-full bg-[rgba(242,237,228,0.86)] backdrop-blur-xl backdrop-saturate-150 border border-[var(--line)] shadow-[var(--shadow-md)]'
                    : 'max-w-[1280px] h-[80px] px-[var(--gut)] bg-transparent'
                }`
              : 'mx-auto max-w-[1184px] h-[58px] px-5 rounded-[12px] bg-[rgba(242,237,228,0.88)] backdrop-blur-[18px] backdrop-saturate-150 border border-[var(--line)] shadow-[var(--shadow-sm)] flex items-center justify-between'
          }
        >
          <Link href="/" className="shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--brass)] rounded-md">
            <BrandMark />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            <Link
              href="/product"
              className="px-3.5 py-2 text-[14px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] rounded-full hover:bg-[rgba(26,26,22,0.05)] transition-colors"
            >
              Product
            </Link>

            {/* Roles Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('roles')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'roles'}
                onClick={() => setOpenMenu(openMenu === 'roles' ? null : 'roles')}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-[14px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] rounded-full hover:bg-[rgba(26,26,22,0.05)] transition-colors"
              >
                Roles
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openMenu === 'roles' ? 'rotate-180' : ''}`} />
              </button>

              {openMenu === 'roles' && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[780px] z-[70]">
                  <div className="animate-nav-in rounded-[22px] bg-[var(--card)] border border-[var(--line)] shadow-[var(--shadow-lg)] p-6">
                    <div className="grid grid-cols-3 gap-x-4 gap-y-1.5">
                      {HIRE_ROLES.map((role) => (
                        <Link
                          key={role.slug}
                          href={`/hire/${role.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="group flex items-center justify-between px-3 py-2 rounded-[10px] text-[13.5px] text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--paper)] transition-colors"
                        >
                          <span className="font-medium">{role.label}</span>
                          <span className="text-[11px] text-[var(--muted)] opacity-0 group-hover:opacity-100 transition-opacity">
                            {role.category}
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-3.5 border-t border-[var(--line)] flex items-center justify-between">
                      <span className="text-[12.5px] text-[var(--muted)]">
                        17 specialized n8n &amp; AI workflows ready to deploy
                      </span>
                      <Link
                        href="/hire"
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--brass)] hover:text-[var(--ink)] transition-colors"
                      >
                        See every role <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/pricing"
              className="px-3.5 py-2 text-[14px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] rounded-full hover:bg-[rgba(26,26,22,0.05)] transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/enterprise"
              className="px-3.5 py-2 text-[14px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] rounded-full hover:bg-[rgba(26,26,22,0.05)] transition-colors"
            >
              Enterprise
            </Link>
            <Link
              href="/integrations"
              className="px-3.5 py-2 text-[14px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] rounded-full hover:bg-[rgba(26,26,22,0.05)] transition-colors"
            >
              Integrations
            </Link>

            {/* Resources Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('resources')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'resources'}
                onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-[14px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] rounded-full hover:bg-[rgba(26,26,22,0.05)] transition-colors"
              >
                Resources
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openMenu === 'resources' ? 'rotate-180' : ''}`} />
              </button>

              {openMenu === 'resources' && (
                <div className="absolute right-0 top-full pt-2 w-[398px] z-[70]">
                  <div className="animate-nav-in rounded-[22px] bg-[var(--card)] border border-[var(--line)] shadow-[var(--shadow-lg)] p-4">
                    <div className="grid grid-cols-2 gap-1.5">
                      {RESOURCE_LINKS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="block p-2.5 rounded-[10px] hover:bg-[var(--paper)] transition-colors"
                        >
                          <div className="text-[13.5px] font-medium text-[var(--ink)]">{item.label}</div>
                          <div className="text-[11.5px] text-[var(--muted)] line-clamp-1 mt-0.5">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              href="/login"
              className="px-3.5 py-2 text-[14px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/contact-sales"
              className="inline-flex items-center justify-center h-[40px] px-4 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14px] font-medium hover:bg-[var(--ink-2)] transition-colors"
            >
              Start a project
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[var(--ink)] hover:bg-[rgba(26,26,22,0.06)] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 top-[76px] z-[65]">
            <div
              className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div className="relative mx-4 mt-2 rounded-[22px] bg-[var(--card)] border border-[var(--line)] shadow-[var(--shadow-lg)] p-5 max-h-[calc(100vh-100px)] overflow-y-auto animate-nav-in">
              <div className="flex flex-col gap-1">
                <Link
                  href="/product"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-[10px] text-[15px] font-medium text-[var(--ink)] hover:bg-[var(--paper)]"
                >
                  Product
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === 'roles' ? null : 'roles')}
                  className="flex items-center justify-between px-3 py-2.5 rounded-[10px] text-[15px] font-medium text-[var(--ink)] hover:bg-[var(--paper)]"
                >
                  <span>Roles</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileSection === 'roles' ? 'rotate-180' : ''}`} />
                </button>
                {mobileSection === 'roles' && (
                  <div className="pl-3 pb-2 grid grid-cols-1 gap-1">
                    {HIRE_ROLES.slice(0, 8).map((r) => (
                      <Link
                        key={r.slug}
                        href={`/hire/${r.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="px-3 py-1.5 text-[14px] text-[var(--muted)] hover:text-[var(--ink)]"
                      >
                        {r.label}
                      </Link>
                    ))}
                    <Link
                      href="/hire"
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-1.5 text-[14px] font-semibold text-[var(--brass)]"
                    >
                      See every role →
                    </Link>
                  </div>
                )}

                <Link
                  href="/pricing"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-[10px] text-[15px] font-medium text-[var(--ink)] hover:bg-[var(--paper)]"
                >
                  Pricing
                </Link>
                <Link
                  href="/enterprise"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-[10px] text-[15px] font-medium text-[var(--ink)] hover:bg-[var(--paper)]"
                >
                  Enterprise
                </Link>
                <Link
                  href="/integrations"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-[10px] text-[15px] font-medium text-[var(--ink)] hover:bg-[var(--paper)]"
                >
                  Integrations
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === 'resources' ? null : 'resources')}
                  className="flex items-center justify-between px-3 py-2.5 rounded-[10px] text-[15px] font-medium text-[var(--ink)] hover:bg-[var(--paper)]"
                >
                  <span>Resources</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileSection === 'resources' ? 'rotate-180' : ''}`} />
                </button>
                {mobileSection === 'resources' && (
                  <div className="pl-3 pb-2 grid grid-cols-1 gap-1">
                    {RESOURCE_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="px-3 py-1.5 text-[14px] text-[var(--muted)] hover:text-[var(--ink)]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-[var(--line)] flex flex-col gap-2.5">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full h-10 inline-flex items-center justify-center rounded-full border border-[var(--line-strong)] text-[14px] font-medium text-[var(--ink)]"
                >
                  Log in
                </Link>
                <Link
                  href="/contact-sales"
                  onClick={() => setMobileOpen(false)}
                  className="w-full h-10 inline-flex items-center justify-center rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14px] font-medium"
                >
                  Start a project
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
