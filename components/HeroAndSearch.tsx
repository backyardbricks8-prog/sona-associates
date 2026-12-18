'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  PhoneCall,
  Search,
  Star,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  HERO_MEDIA,
  SEARCH_OPTIONS,
  buildWhatsAppUrl,
} from '@/lib/site-data';
import { scrollToSection } from '@/lib/scroll';

export function HeroAndSearch() {
  const [location, setLocation] = useState<string>(SEARCH_OPTIONS.locations[0]);
  const [propertyType, setPropertyType] = useState<string>(
    SEARCH_OPTIONS.propertyTypes[0]
  );
  const [intent, setIntent] = useState<string>(SEARCH_OPTIONS.intents[0]);
  const [budget, setBudget] = useState<string>(SEARCH_OPTIONS.budgets[0]);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!location || !propertyType || !intent || !budget) {
      setFormError('Please select all preference fields to continue.');
      return;
    }
    setFormError(null);
    const message = [
      `Hello Sona Associates, I am looking for a property with these preferences:`,
      `• Requirement: ${intent}`,
      `• Property Type: ${propertyType}`,
      `• Preferred Location: ${location}`,
      `• Budget Range: ${budget}`,
      `Please share suitable options.`,
    ].join('\n');
    setSubmittedMessage(message);
  }

  return (
    <section id="home" className="relative pb-12 sm:pb-16">
      {/* Full-width Cinematic Hero */}
      <div className="relative min-h-[560px] lg:min-h-[640px] w-full overflow-hidden bg-[#17143D]">
        {/* Fallback CSS gradient mesh + Hero Image */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#17143D] via-[#26205A] to-[#17143D]"
          aria-hidden="true"
        />
        <Image
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        {/* Measured scrim for >=4.5:1 text contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#17143D]/92 via-[#17143D]/72 to-[#17143D]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#17143D]/80 via-transparent to-[#17143D]/30"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex min-h-[560px] lg:min-h-[640px] max-w-7xl flex-col justify-center px-4 pt-12 pb-24 sm:px-6 sm:pb-28 lg:px-8 lg:pb-32">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-[#D8B875]">
              Your Property Journey Starts Here · {BUSINESS_INFO.hindiName}
            </p>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-white text-balance leading-[1.08]"
              style={{ fontSize: 'clamp(2.125rem, 4.4vw, 3.75rem)' }}
            >
              Find a Place You&apos;ll Be Proud to{' '}
              <span className="text-[#D8B875]">Call Home.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Discover the right property with honest guidance, personalised
              assistance and reliable real estate services across West Delhi.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#properties"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('properties');
                }}
                className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#5546C7] px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors duration-150 hover:bg-[#4638B5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B875]"
              >
                Explore Properties
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B875]"
              >
                <PhoneCall className="h-4 w-4 text-[#D8B875]" aria-hidden="true" />
                Talk to Our Experts
              </a>
            </div>

            {/* Clean unboxed Trust Metadata Line */}
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/85">
              <span className="inline-flex items-center gap-1.5 font-semibold text-white tabular-nums">
                <Star
                  className="h-4 w-4 fill-[#D8B875] text-[#D8B875]"
                  aria-hidden="true"
                />
                {BUSINESS_INFO.rating}/5 Google Rating
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="tabular-nums">
                {BUSINESS_INFO.reviewCount} Customer Reviews
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D8B875]" aria-hidden="true" />
                Tilak Nagar &amp; West Delhi
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Property Enquiry Search Card */}
      <div
        id="property-search"
        className="relative z-20 mx-auto -mt-12 sm:-mt-16 max-w-6xl px-4 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="rounded-2xl border border-[#17143D]/10 bg-white/95 p-5 shadow-[0_24px_60px_-15px_rgba(23,20,61,0.14)] backdrop-blur-md sm:p-7">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-display text-lg font-semibold text-[#17143D] sm:text-xl">
              What Are You Looking For?
            </h2>
            <p className="text-xs text-[#19182B]/65 sm:text-sm">
              Send your criteria directly to Sona Associates on WhatsApp
            </p>
          </div>

          <form
            onSubmit={handleSearchSubmit}
            className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
          >
            <div>
              <label
                htmlFor="search-location"
                className="block text-xs font-medium text-[#19182B]/70"
              >
                Location
              </label>
              <select
                id="search-location"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setSubmittedMessage(null);
                }}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#17143D]/15 bg-[#F8F8FC] px-3 text-base sm:text-sm font-medium text-[#19182B] transition-colors focus:border-[#5546C7] focus:bg-white focus:outline-none"
              >
                {SEARCH_OPTIONS.locations.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="search-type"
                className="block text-xs font-medium text-[#19182B]/70"
              >
                Property Type
              </label>
              <select
                id="search-type"
                value={propertyType}
                onChange={(e) => {
                  setPropertyType(e.target.value);
                  setSubmittedMessage(null);
                }}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#17143D]/15 bg-[#F8F8FC] px-3 text-base sm:text-sm font-medium text-[#19182B] transition-colors focus:border-[#5546C7] focus:bg-white focus:outline-none"
              >
                {SEARCH_OPTIONS.propertyTypes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="search-intent"
                className="block text-xs font-medium text-[#19182B]/70"
              >
                Buy / Rent
              </label>
              <select
                id="search-intent"
                value={intent}
                onChange={(e) => {
                  setIntent(e.target.value);
                  setSubmittedMessage(null);
                }}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#17143D]/15 bg-[#F8F8FC] px-3 text-base sm:text-sm font-medium text-[#19182B] transition-colors focus:border-[#5546C7] focus:bg-white focus:outline-none"
              >
                {SEARCH_OPTIONS.intents.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="search-budget"
                className="block text-xs font-medium text-[#19182B]/70"
              >
                Budget
              </label>
              <select
                id="search-budget"
                value={budget}
                onChange={(e) => {
                  setBudget(e.target.value);
                  setSubmittedMessage(null);
                }}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#17143D]/15 bg-[#F8F8FC] px-3 text-base sm:text-sm font-medium text-[#19182B] transition-colors focus:border-[#5546C7] focus:bg-white focus:outline-none"
              >
                {SEARCH_OPTIONS.budgets.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#17143D] px-5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#5546C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5546C7]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              Find Properties
            </button>
          </form>

          {formError && (
            <p role="alert" className="mt-3 text-sm font-medium text-red-700">
              {formError}
            </p>
          )}

          {submittedMessage && (
            <div className="mt-5 flex flex-col gap-4 rounded-xl border border-[#5546C7]/20 bg-[#F8F8FC] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#5546C7]"
                  aria-hidden="true"
                />
                <div className="text-sm text-[#19182B]">
                  <p className="font-semibold text-[#17143D]">
                    Preferences ready to send to Sona Associates
                  </p>
                  <p className="mt-0.5 text-[#19182B]/75">
                    {intent} · {propertyType} · {location} · {budget}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl(submittedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#17143D] px-4 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#5546C7]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D8B875]" aria-hidden="true" />
                  Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedMessage(null)}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-[#17143D]/15 bg-white px-4 text-sm font-medium text-[#19182B] whitespace-nowrap shrink-0 hover:bg-[#F8F8FC]"
                >
                  Edit
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
