'use client';

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './Navbar';
import { HeroAndSearch } from './HeroAndSearch';
import { TrustAndAbout } from './TrustAndAbout';
import {
  ServicesAndProperties,
  type EnquiryPrefill,
} from './ServicesAndProperties';
import { WhyChooseProcessReviews } from './WhyChooseProcessReviews';
import { ContactAndFooter } from './ContactAndFooter';

export function SonaLandingClient() {
  const [intent, setIntent] = useState('Buy');
  const [preferredLocation, setPreferredLocation] = useState('');
  const [message, setMessage] = useState('');
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(
    null
  );

  function handleSelectEnquiry(prefill: Omit<EnquiryPrefill, 'nonce'>) {
    if (prefill.intent) {
      setIntent(prefill.intent);
    }
    if (prefill.location) {
      setPreferredLocation(prefill.location);
    }
    if (prefill.message) {
      setMessage(prefill.message);
    }
    setSubmittedWhatsAppUrl(null);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#F8F8FC] text-[#19182B]">
        <Navbar />
        <main>
          <HeroAndSearch />
          <TrustAndAbout />
          <ServicesAndProperties onSelectEnquiry={handleSelectEnquiry} />
          <WhyChooseProcessReviews />
          <ContactAndFooter
            intent={intent}
            onIntentChange={setIntent}
            preferredLocation={preferredLocation}
            onPreferredLocationChange={setPreferredLocation}
            message={message}
            onMessageChange={setMessage}
            submittedWhatsAppUrl={submittedWhatsAppUrl}
            onSubmittedWhatsAppUrlChange={setSubmittedWhatsAppUrl}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
