'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { CONTACT, MEDIA, NAV_ITEMS, SITE } from '@/lib/constants';

/**
 * Sticky site header.
 * - Transparent over the dark hero, frosted ivory once the page scrolls.
 * - Highlights the section currently in view.
 * - Accessible full-screen mobile menu (Esc to close, scroll lock, inert when hidden).
 * The cinematic controller toggles `header-visible` / `header-hidden` on #site-header.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  /* Solid background after leaving the top of the page */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Active-section tracking for nav highlighting */
  useEffect(() => {
    const ids = NAV_ITEMS.map((n) => n.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* Mobile menu: Esc to close + lock page scroll while open */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  /* Close the mobile menu if the viewport grows to desktop */
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const onDark = !scrolled && !menuOpen;

  return (
    <header
      id="site-header"
      className="fixed top-0 left-0 right-0 z-[100] header-visible"
      data-component="header"
    >
      {/* Backdrop: transparent over hero → frosted ivory on scroll */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-all duration-500 ${
          onDark
            ? 'bg-gradient-to-b from-black/45 to-transparent'
            : 'bg-[#FAF7F2]/85 backdrop-blur-xl backdrop-saturate-150 shadow-[0_1px_0_var(--color-line)]'
        }`}
      />

      <div className="relative content-max flex items-center justify-between h-[var(--header-h)]">
        <a
          href="#hero"
          onClick={closeMenu}
          className="flex items-center gap-3.5 shrink-0 py-2 group"
          aria-label={`${SITE.name} — back to top`}
        >
          <span className="relative h-10 w-10 md:h-12 md:w-12 flex items-center justify-center">
            <Image
              src={MEDIA.logo}
              alt=""
              width={48}
              height={48}
              className="h-9 w-9 md:h-11 md:w-11 object-contain transition-transform duration-500 group-hover:scale-105"
              preload
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span
              className={`text-xs md:text-sm font-medium tracking-[0.22em] uppercase transition-colors duration-500 ${
                onDark ? 'text-white' : 'text-[#2C2C2C]'
              }`}
            >
              Harmony
            </span>
            <span
              className={`text-[10px] md:text-[11px] tracking-[0.3em] uppercase transition-colors duration-500 ${
                onDark ? 'text-[#C09A6B]' : 'text-accent-ink'
              }`}
            >
              Harikesh
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 xl:gap-9">
          <ul className="flex items-center gap-6 xl:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative py-2 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors duration-300 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform after:duration-500 ${
                      isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                    } ${
                      onDark
                        ? 'text-white/85 hover:text-white'
                        : isActive
                          ? 'text-accent-ink'
                          : 'text-[#2C2C2C]/80 hover:text-[#2C2C2C]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={`tel:${CONTACT.phone}`}
            className={`hidden xl:inline-flex items-center gap-2 text-[11px] tracking-[0.14em] transition-colors ${
              onDark ? 'text-white/85 hover:text-white' : 'text-[#2C2C2C]/80 hover:text-[#2C2C2C]'
            }`}
          >
            <PhoneIcon />
            <span>{CONTACT.phoneDisplay}</span>
          </a>
          <a href="#enquire" className="btn btn-primary !min-h-0 !py-3 !px-6">
            Enquire
          </a>
        </nav>

        {/* Mobile / tablet hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          className="lg:hidden relative z-10 w-11 h-11 -mr-2 flex flex-col items-center justify-center gap-1.5 rounded-full"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`block w-5 h-px transition-all duration-300 ${onDark ? 'bg-white' : 'bg-[#2C2C2C]'} ${
                menuOpen
                  ? i === 0
                    ? 'rotate-45 translate-y-[7px]'
                    : i === 1
                      ? 'opacity-0'
                      : '-rotate-45 -translate-y-[7px]'
                  : ''
              }`}
            />
          ))}
        </button>
      </div>

      {/* Mobile Menu — full-screen editorial overlay */}
      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={`lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-var(--header-h))] bg-[#FAF7F2] transition-[opacity,transform] duration-500 ease-[var(--ease-out)] ${
          menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile" className="content-max h-full flex flex-col justify-between py-10 overflow-y-auto">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item, i) => (
              <li key={item.href} className="border-b border-line">
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-baseline justify-between py-5 heading-editorial text-3xl text-[#2C2C2C] hover:text-accent-ink transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-[11px] font-sans tracking-[0.2em] text-light" aria-hidden="true">
                    0{i + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-10 flex flex-col gap-4">
            <a href="#enquire" onClick={closeMenu} className="btn btn-primary w-full">
              Enquire Now
            </a>
            <a href={`tel:${CONTACT.phone}`} className="btn btn-outline w-full">
              <PhoneIcon />
              Call {CONTACT.phoneDisplay}
            </a>
            <p className="text-caption text-center mt-2">RERA: {SITE.rera}</p>
          </div>
        </nav>
      </div>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-3.5 h-3.5" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
      />
    </svg>
  );
}
