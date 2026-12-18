'use client';

import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  ABOUT_MEDIA,
  BUSINESS_INFO,
  TRUST_PILLARS,
} from '@/lib/site-data';
import { scrollToSection } from '@/lib/scroll';
import { Reveal } from './MotionPrimitives';

export function TrustAndAbout() {
  return (
    <>
      {/* Trust Bar */}
      <section
        aria-labelledby="trust-heading"
        className="border-y border-[#17143D]/10 bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id="trust-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#17143D] sm:text-3xl"
              >
                A Name Built on Trust
              </h2>
              <p className="text-sm text-[#19182B]/70">
                Serving families and investors across {BUSINESS_INFO.serviceArea}
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 divide-y divide-[#17143D]/10 sm:grid-cols-2 sm:divide-y-0 sm:gap-8 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.05}>
                <div className="py-5 sm:py-0 sm:border-t sm:border-[#17143D]/10 sm:pt-5">
                  <span className="font-display text-xs font-semibold tracking-wider text-[#5546C7] tabular-nums">
                    {pillar.number}.
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#17143D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#19182B]/75">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 sm:py-24 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Architectural Interior Image */}
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px] w-full overflow-hidden rounded-2xl border border-[#17143D]/10 bg-gradient-to-br from-[#17143D]/10 to-[#5546C7]/10">
                <Image
                  src={ABOUT_MEDIA.image}
                  alt={ABOUT_MEDIA.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
                <div
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#17143D]/80 via-[#17143D]/35 to-transparent p-5 sm:p-6"
                  aria-hidden="true"
                >
                  <p className="text-xs font-medium text-[#D8B875]">
                    {BUSINESS_INFO.name} · {BUSINESS_INFO.hindiName}
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Krishna Park Extension, Tilak Nagar · New Delhi
                  </p>
                </div>
              </div>
            </Reveal>

            {/* About Copy & Highlights */}
            <Reveal
              delay={0.08}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="text-sm font-semibold tracking-wide text-[#5546C7]">
                About Sona Associates
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#17143D] text-balance sm:text-4xl">
                More Than Property. We Help You Find the Right Place.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#19182B]/80">
                Sona Associates is a real estate consultancy based in Krishna
                Park Extension, Delhi. We help customers navigate property
                decisions with personalised assistance, professional guidance
                and a focus on transparent dealings.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#17143D]/10 bg-white p-4"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#5546C7]/10 text-[#5546C7]">
                      <Check className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-[#19182B]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#17143D] px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#5546C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5546C7]"
                >
                  Get to Know Us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
