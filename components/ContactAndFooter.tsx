'use client';

import { useState, type FormEvent, type MouseEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Home,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/lib/site-data';
import { scrollToSection } from '@/lib/scroll';
import { Reveal } from './MotionPrimitives';

interface ContactAndFooterProps {
  intent: string;
  onIntentChange: (value: string) => void;
  preferredLocation: string;
  onPreferredLocationChange: (value: string) => void;
  message: string;
  onMessageChange: (value: string) => void;
  submittedWhatsAppUrl: string | null;
  onSubmittedWhatsAppUrlChange: (url: string | null) => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  intent?: string;
}

export function ContactAndFooter({
  intent,
  onIntentChange,
  preferredLocation,
  onPreferredLocationChange,
  message,
  onMessageChange,
  submittedWhatsAppUrl,
  onSubmittedWhatsAppUrlChange,
}: ContactAndFooterProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  function validateForm(): FormErrors {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!intent) {
      nextErrors.intent = 'Please choose Buy, Rent, Sell, or Consultation.';
    }
    return nextErrors;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const formatted = [
      `Hello Sona Associates, new property enquiry:`,
      `• Name: ${fullName.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Looking For: ${intent}`,
      preferredLocation.trim()
        ? `• Preferred Location: ${preferredLocation.trim()}`
        : null,
      message.trim() ? `• Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    onSubmittedWhatsAppUrlChange(buildWhatsAppUrl(formatted));
  }

  function handleFooterLinkClick(
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) {
    e.preventDefault();
    scrollToSection(sectionId);
  }

  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="border-t border-[#17143D]/10 bg-white py-16 sm:py-24 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-[#5546C7]">
                Let&apos;s Find Your Next Property
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#17143D] text-balance sm:text-4xl">
                Your Dream Property Could Be One Conversation Away.
              </h2>
              <p className="mt-3 text-base text-[#19182B]/75">
                Connect with {BUSINESS_INFO.name} for personalised property
                assistance across {BUSINESS_INFO.serviceArea}.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Direct Details & Embedded Google Map */}
            <Reveal className="lg:col-span-6 flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="group rounded-2xl border border-[#17143D]/10 bg-[#F8F8FC] p-5 transition-colors hover:border-[#5546C7]/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5546C7]"
                >
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#5546C7]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Us Directly</span>
                  </div>
                  <p className="mt-2 font-display text-lg font-bold text-[#17143D] tabular-nums group-hover:text-[#5546C7]">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </a>

                <div className="rounded-2xl border border-[#17143D]/10 bg-[#F8F8FC] p-5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#5546C7]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>Opening Hours</span>
                  </div>
                  <p className="mt-2 font-display text-lg font-bold text-[#17143D]">
                    {BUSINESS_INFO.openingHours}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#17143D]/10 bg-[#F8F8FC] p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#5546C7]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#17143D]">
                        Office Address
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#19182B]/80">
                        {BUSINESS_INFO.address}
                      </p>
                    </div>
                  </div>
                  <a
                    href={BUSINESS_INFO.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 self-start text-xs font-semibold text-[#5546C7] whitespace-nowrap shrink-0 hover:underline"
                  >
                    Directions
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Embedded Google Map (Keyless Standard Embed) */}
              <div className="overflow-hidden rounded-2xl border border-[#17143D]/10 bg-[#F8F8FC]">
                <iframe
                  title="Sona Associates Office Location in Tilak Nagar, Delhi"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="block min-h-[250px] sm:min-h-[300px] w-full"
                />
                <div className="flex flex-col gap-3 border-t border-[#17143D]/10 bg-[#F8F8FC] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs font-medium text-[#19182B]/75">
                    {BUSINESS_INFO.name} · Krishna Park Extension, Tilak Nagar
                  </p>
                  <a
                    href={BUSINESS_INFO.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#17143D] px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#5546C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5546C7]"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#D8B875]" aria-hidden="true" />
                    Get Directions
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Validated WhatsApp Enquiry Form */}
            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="h-full rounded-2xl border border-[#17143D]/10 bg-[#F8F8FC] p-5 sm:p-8">
                <h3 className="font-display text-xl font-bold text-[#17143D]">
                  Send a Property Enquiry
                </h3>
                <p className="mt-1.5 text-sm text-[#19182B]/70">
                  Fill in your details below to connect directly with our team on
                  WhatsApp.
                </p>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#19182B]"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        onSubmittedWhatsAppUrlChange(null);
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'contact-name-error' : undefined
                      }
                      placeholder="Enter your full name"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#17143D]/15 bg-white px-3.5 text-base sm:text-sm text-[#19182B] placeholder:text-[#19182B]/40 focus:border-[#5546C7] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-[#19182B]"
                      >
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          onSubmittedWhatsAppUrlChange(null);
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'contact-phone-error' : undefined
                        }
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#17143D]/15 bg-white px-3.5 text-base sm:text-sm text-[#19182B] tabular-nums placeholder:text-[#19182B]/40 focus:border-[#5546C7] focus:outline-none"
                      />
                      {errors.phone && (
                        <p
                          id="contact-phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-intent"
                        className="block text-sm font-medium text-[#19182B]"
                      >
                        Looking to Buy or Rent{' '}
                        <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="contact-intent"
                        name="intent"
                        value={intent}
                        onChange={(e) => {
                          onIntentChange(e.target.value);
                          onSubmittedWhatsAppUrlChange(null);
                        }}
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#17143D]/15 bg-white px-3.5 text-base sm:text-sm text-[#19182B] focus:border-[#5546C7] focus:outline-none"
                      >
                        <option value="Buy">Buy Property</option>
                        <option value="Rent">Rent Property</option>
                        <option value="Sell">Sell Property</option>
                        <option value="Consultation">
                          Property Consultation
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block text-sm font-medium text-[#19182B]"
                    >
                      Preferred Location
                    </label>
                    <input
                      id="contact-location"
                      name="preferredLocation"
                      type="text"
                      value={preferredLocation}
                      onChange={(e) => {
                        onPreferredLocationChange(e.target.value);
                        onSubmittedWhatsAppUrlChange(null);
                      }}
                      placeholder="e.g., Tilak Nagar, Krishna Park Extension, West Delhi"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#17143D]/15 bg-white px-3.5 text-base sm:text-sm text-[#19182B] placeholder:text-[#19182B]/40 focus:border-[#5546C7] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#19182B]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        onMessageChange(e.target.value);
                        onSubmittedWhatsAppUrlChange(null);
                      }}
                      placeholder="Share your preferred bedrooms, floor, budget, or timeline..."
                      className="mt-1.5 w-full rounded-xl border border-[#17143D]/15 bg-white p-3.5 text-base sm:text-sm text-[#19182B] placeholder:text-[#19182B]/40 focus:border-[#5546C7] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#17143D] px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#5546C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5546C7]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Submit Enquiry
                  </button>
                </form>

                {submittedWhatsAppUrl && (
                  <div
                    role="status"
                    className="mt-5 rounded-xl border border-[#5546C7]/25 bg-white p-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#5546C7]"
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-[#17143D]">
                          Enquiry validated and ready to send
                        </p>
                        <p className="mt-1 text-xs text-[#19182B]/70">
                          Click below to open WhatsApp with your message
                          pre-filled for {BUSINESS_INFO.name}.
                        </p>
                        <a
                          href={submittedWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#5546C7] px-4 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#4638B5]"
                        >
                          <MessageCircle
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          Send Enquiry on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#17143D] text-white">
        <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 sm:pb-14 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-[#D8B875]">
                  <Home className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-display text-lg font-bold tracking-tight">
                  {BUSINESS_INFO.name} · {BUSINESS_INFO.hindiName}
                </span>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
                {BUSINESS_INFO.tagline} Honest property guidance across{' '}
                {BUSINESS_INFO.serviceArea}.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-semibold text-[#D8B875]">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a
                    href="#home"
                    onClick={(e) => handleFooterLinkClick(e, 'home')}
                    className="inline-block py-0.5 hover:text-white transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => handleFooterLinkClick(e, 'about')}
                    className="inline-block py-0.5 hover:text-white transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleFooterLinkClick(e, 'services')}
                    className="inline-block py-0.5 hover:text-white transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#properties"
                    onClick={(e) => handleFooterLinkClick(e, 'properties')}
                    className="inline-block py-0.5 hover:text-white transition-colors"
                  >
                    Properties
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => handleFooterLinkClick(e, 'contact')}
                    className="inline-block py-0.5 hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-semibold text-[#D8B875]">
                Consultancy Desk
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-medium text-white tabular-nums hover:text-[#D8B875] transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="leading-relaxed">{BUSINESS_INFO.address}</li>
                <li>{BUSINESS_INFO.openingHours}</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-nowrap items-center justify-between gap-2 sm:gap-4 border-t border-white/10 pt-7 text-[8.5px] min-[360px]:text-[9.5px] min-[400px]:text-[10.5px] sm:text-[11px] tracking-[-0.01em] sm:tracking-normal text-[#A5A5B5]">
            <p className="whitespace-nowrap shrink-0">
              Developed by{' '}
              <a
                href="https://www.instagram.com/falconmedia.india/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A5A5B5] underline-offset-2 transition-colors duration-150 hover:text-[#D8B875] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B875] rounded-xs"
              >
                Falcon Media
              </a>
            </p>
            <p className="whitespace-nowrap shrink-0 text-right">
              © 2026 Sona Associates. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Icon-Only WhatsApp Button */}
      <a
        href={buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sona Associates on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#17143D] text-[#D8B875] shadow-[0_12px_30px_-8px_rgba(23,20,61,0.45)] ring-1 ring-white/15 transition-transform duration-150 hover:scale-105 hover:bg-[#5546C7] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5546C7]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
    </>
  );
}
