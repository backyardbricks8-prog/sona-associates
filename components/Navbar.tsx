'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { Home, Menu, X } from 'lucide-react';
import { scrollToSection } from '@/lib/scroll';

const NAV_LINKS = [
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'properties', label: 'Properties', href: '#properties' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'services',
  'properties',
  'reviews',
  'contact',
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -60% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollBottom = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection('contact');
      } else if (window.scrollY < 120) {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScrollBottom, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBottom);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  function handleNavClick(e: MouseEvent<HTMLAnchorElement>, sectionId: string) {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection(sectionId);
    scrollToSection(sectionId);
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#17143D]/10 bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-2.5 text-[#17143D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5546C7] rounded-md"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#17143D] text-[#D8B875]">
            <Home className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="font-display text-base sm:text-lg font-bold tracking-tight">
            Sona Associates
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#5546C7] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5546C7] rounded-xs ${
                  isActive
                    ? 'text-[#17143D] font-semibold after:w-full'
                    : 'text-[#19182B]/75 hover:text-[#17143D] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#property-search"
            onClick={(e) => handleNavClick(e, 'property-search')}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#17143D] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#5546C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5546C7]"
          >
            Find Your Property
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#17143D]/15 text-[#17143D] md:hidden transition-colors hover:bg-[#F8F8FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5546C7]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#17143D]/10 bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#home"
              aria-current={activeSection === 'home' ? 'location' : undefined}
              onClick={(e) => handleNavClick(e, 'home')}
              className={`rounded-lg px-3 py-2.5 min-h-[44px] flex items-center text-sm font-medium transition-colors ${
                activeSection === 'home'
                  ? 'bg-[#F8F8FC] font-semibold text-[#5546C7]'
                  : 'text-[#19182B] hover:bg-[#F8F8FC]'
              }`}
            >
              Home
            </a>
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`rounded-lg px-3 py-2.5 min-h-[44px] flex items-center text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F8F8FC] font-semibold text-[#5546C7]'
                      : 'text-[#19182B] hover:bg-[#F8F8FC]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#property-search"
              onClick={(e) => handleNavClick(e, 'property-search')}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-[#17143D] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#5546C7]"
            >
              Find Your Property
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
