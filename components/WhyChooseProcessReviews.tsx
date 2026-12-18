import { ArrowUpRight, CheckCircle2, Quote, Star } from 'lucide-react';
import {
  BUSINESS_INFO,
  CUSTOMER_REVIEWS,
  PROCESS_STEPS,
  WHY_CHOOSE_FEATURES,
} from '@/lib/site-data';
import { Reveal } from './MotionPrimitives';

export function WhyChooseProcessReviews() {
  return (
    <>
      {/* Why Choose Us & 3-Step Process */}
      <section
        id="process"
        className="border-y border-[#17143D]/10 bg-white py-16 sm:py-24 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Why Choose Sona Associates */}
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl bg-[#17143D] p-5 text-white sm:p-9">
                <div>
                  <p className="text-sm font-medium text-[#D8B875]">
                    Why Sona Associates
                  </p>
                  <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl">
                    Why Customers Choose Sona Associates
                  </h2>

                  <ul className="mt-7 space-y-4">
                    {WHY_CHOOSE_FEATURES.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#D8B875]"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-white/90 sm:text-base">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-white/12 pt-6">
                  <p className="text-xs text-white/65">Service Coverage</p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {BUSINESS_INFO.serviceArea}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* 3 Simple Steps */}
            <Reveal delay={0.08} className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-semibold tracking-wide text-[#5546C7]">
                How It Works
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#17143D] text-balance sm:text-4xl">
                Your Property Journey in 3 Simple Steps
              </h2>

              <div className="mt-8 space-y-4">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="flex flex-col gap-3 rounded-2xl border border-[#17143D]/10 bg-[#F8F8FC] p-5 sm:flex-row sm:items-start sm:gap-6 sm:p-6"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white font-display text-lg font-bold text-[#5546C7] border border-[#17143D]/10 tabular-nums">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#17143D]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#19182B]/75 sm:text-base">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Client Experiences / Google Reviews */}
      <section id="reviews" className="py-16 sm:py-24 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold tracking-wide text-[#5546C7]">
                  Client Experiences
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#17143D] text-balance sm:text-4xl">
                  Trusted by Our Happy Customers
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#19182B]/80">
                  <span
                    className="inline-flex items-center gap-1"
                    aria-label="4.7 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#D8B875] text-[#D8B875]"
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                  <span className="font-semibold text-[#17143D] tabular-nums">
                    4.7 out of 5
                  </span>
                  <span aria-hidden="true" className="text-[#19182B]/30">
                    ·
                  </span>
                  <span className="tabular-nums">
                    {BUSINESS_INFO.reviewCount} Google Reviews
                  </span>
                </div>
              </div>

              <a
                href={BUSINESS_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#17143D]/15 bg-white px-5 text-sm font-semibold text-[#17143D] whitespace-nowrap shrink-0 self-start sm:self-auto transition-colors hover:border-[#5546C7] hover:text-[#5546C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5546C7]"
              >
                View on Google
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CUSTOMER_REVIEWS.map((review, index) => (
              <Reveal key={review.name} delay={index * 0.05}>
                <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-[#17143D]/10 bg-white p-5 sm:p-7">
                  <div>
                    <Quote
                      className="h-6 w-6 text-[#D8B875]"
                      aria-hidden="true"
                    />
                    <p className="mt-4 text-base leading-relaxed text-[#19182B]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <footer className="mt-6 flex items-center justify-between border-t border-[#17143D]/10 pt-4 text-sm">
                    <cite className="font-display font-semibold not-italic text-[#17143D]">
                      {review.name}
                    </cite>
                    <span className="text-xs text-[#19182B]/60">
                      {review.sourceLabel}
                    </span>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
