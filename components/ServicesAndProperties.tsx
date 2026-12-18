'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Handshake,
  Home,
  KeyRound,
  MapPin,
  Maximize2,
  MessagesSquare,
} from 'lucide-react';
import {
  PROPERTY_CATEGORIES,
  SERVICES,
  SHOWCASE_PROPERTIES,
  type PropertyCategory,
  type ServiceIconKey,
} from '@/lib/site-data';
import { scrollToSection } from '@/lib/scroll';
import { Reveal } from './MotionPrimitives';

export interface EnquiryPrefill {
  intent?: string;
  location?: string;
  message?: string;
  nonce: number;
}

interface ServicesAndPropertiesProps {
  onSelectEnquiry: (prefill: Omit<EnquiryPrefill, 'nonce'>) => void;
}

function renderServiceIcon(icon: ServiceIconKey) {
  switch (icon) {
    case 'house':
      return <Home className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'key-round':
      return <KeyRound className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'messages-square':
      return (
        <MessagesSquare className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
      );
  }
}

export function ServicesAndProperties({
  onSelectEnquiry,
}: ServicesAndPropertiesProps) {
  const [activeCategory, setActiveCategory] = useState<PropertyCategory>('All');

  const visibleProperties =
    activeCategory === 'All'
      ? SHOWCASE_PROPERTIES
      : SHOWCASE_PROPERTIES.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Services Section */}
      <section
        id="services"
        className="border-y border-[#17143D]/10 bg-white py-16 sm:py-24 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-[#5546C7]">
                Our Services
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#17143D] text-balance sm:text-4xl">
                Real Estate Solutions Under One Roof
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.05}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectEnquiry({
                      intent: service.inquiryIntent,
                      message: `I would like assistance with ${service.title}.`,
                    });
                    scrollToSection('contact');
                  }}
                  className="group flex h-full w-full flex-col justify-between rounded-2xl border border-[#17143D]/10 bg-[#F8F8FC] p-5 sm:p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5546C7]/35 hover:bg-white hover:shadow-[0_16px_40px_-16px_rgba(23,20,61,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5546C7]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#17143D] text-[#D8B875] transition-colors group-hover:bg-[#5546C7] group-hover:text-white">
                        {renderServiceIcon(service.icon)}
                      </span>
                      <span className="font-display text-xs font-semibold text-[#19182B]/45 tabular-nums">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-[#17143D]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#19182B]/75">
                      {service.description}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5546C7]">
                    Enquire for Service
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Properties Section */}
      <section id="properties" className="py-16 sm:py-24 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold tracking-wide text-[#5546C7]">
                  Explore Properties · Sample Showcase
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#17143D] text-balance sm:text-4xl">
                  Find Your Perfect Property
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#19182B]/75 sm:text-base">
                  Representative property categories across Tilak Nagar and West
                  Delhi. Images below illustrate property styles—enquire directly
                  for current verified listings and pricing.
                </p>
              </div>

              {/* Interactive Category Filter Controls */}
              <div
                role="tablist"
                aria-label="Property Categories"
                className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#17143D]/10 bg-white p-1.5 self-start lg:self-auto"
              >
                {PROPERTY_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="properties-grid"
                      onClick={() => setActiveCategory(category)}
                      className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5546C7] ${
                        isActive
                          ? 'bg-[#17143D] text-white'
                          : 'text-[#19182B]/75 hover:bg-[#F8F8FC] hover:text-[#17143D]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div
            id="properties-grid"
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {visibleProperties.map((property, index) => (
              <Reveal key={property.id} delay={index * 0.05}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#17143D]/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-18px_rgba(23,20,61,0.14)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#17143D]/10 to-[#5546C7]/10">
                    <Image
                      src={property.image}
                      alt={property.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      {/* Clean unboxed metadata line */}
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5546C7]">
                        <span>{property.category}</span>
                        <span aria-hidden="true" className="text-[#19182B]/30">
                          ·
                        </span>
                        <span className="text-[#19182B]/65">{property.note}</span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-[#17143D]">
                        {property.title}
                      </h3>

                      <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#19182B]/75">
                        <MapPin
                          className="h-4 w-4 shrink-0 text-[#5546C7]"
                          aria-hidden="true"
                        />
                        <span>{property.location}</span>
                      </p>

                      <dl className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3 border-y border-[#17143D]/10 py-3.5 text-xs text-[#19182B]/80">
                        <div className="flex items-center gap-2">
                          <BedDouble
                            className="h-4 w-4 shrink-0 text-[#17143D]/60"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="sr-only">Bedrooms</dt>
                            <dd className="font-medium">{property.bedroomsLabel}</dd>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Bath
                            className="h-4 w-4 shrink-0 text-[#17143D]/60"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="sr-only">Bathrooms</dt>
                            <dd className="font-medium">{property.bathroomsLabel}</dd>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Maximize2
                            className="h-4 w-4 shrink-0 text-[#17143D]/60"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="sr-only">Area</dt>
                            <dd className="font-medium">{property.areaLabel}</dd>
                          </div>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-5 flex flex-col items-stretch gap-3 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between">
                      <div>
                        <p className="text-xs text-[#19182B]/60">Guidance &amp; Pricing</p>
                        <p className="font-display text-base font-bold text-[#17143D]">
                          {property.priceLabel}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectEnquiry({
                            intent:
                              property.category === 'Rental Properties'
                                ? 'Rent'
                                : 'Buy',
                            location: property.location,
                            message: `I would like details on current ${property.category} options in ${property.location}.`,
                          });
                          scrollToSection('contact');
                        }}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#17143D] px-5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#5546C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5546C7]"
                      >
                        Enquire Now
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
