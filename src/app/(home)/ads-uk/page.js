"use client";

import { useState, useCallback } from 'react';
import Script from 'next/script';
import AdsUkHero from '../../../components/adsUk/AdsUkHero';
import UkServicesSection from '../../../components/adsUk/UkServicesSection';
import UkWhatWeHelpSection from '../../../components/adsUk/UkWhatWeHelpSection';
import UkHowItWorksSection from '../../../components/adsUk/UkHowItWorksSection';
import UkWhyChooseUsSection from '../../../components/adsUk/UkWhyChooseUsSection';
import UkReviewsSection from '../../../components/adsUk/UkReviewsSection';
import UkFaqSection from '../../../components/adsUk/UkFaqSection';
import UkFinalCtaSection from '../../../components/adsUk/UkFinalCtaSection';
import UkCardPopupForm from '../../../components/adsUk/UkCardPopupForm';
import FeedbackReviewComponent from '../../../components/home/FeedbackReviewComponent';
import VisitorTracker from '../../../components/common/VisitorTracker';
import StickyWhatsAppButton from '../../../components/common/StickyWhatsAppButton';

export default function AdsUkPage() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [popupService, setPopupService] = useState('Tourist Visa (Holidays & Sightseeing)');

  const scrollToHowItWorks = useCallback(() => {
    const section = document.getElementById('how-it-works');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const openConsultationPopup = useCallback((service = 'Tourist Visa (Holidays & Sightseeing)') => {
    setPopupService(service);
    setIsPopupOpen(true);
  }, []);

  const closeConsultationPopup = useCallback(() => {
    setIsPopupOpen(false);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-gray-900 pb-20 sm:pb-8">
      {/* Google tag (gtag.js) */}
      <Script
        async
        src="https://www.googletagmanager.com/gtag/js?id=AW-18482140930"
        strategy="afterInteractive"
      />
      <Script id="google-ads-tag-uk" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'AW-18482140930');
        `}
      </Script>

      {/* Visitor tracking */}
      <VisitorTracker />

      {/* Hero Section */}
      <AdsUkHero
        onBookingClick={() => openConsultationPopup('Tourist Visa (Holidays & Sightseeing)')}
        onSeeHowItWorksClick={scrollToHowItWorks}
      />

      {/* Why Choose JM Visa Services Section */}
      <UkWhyChooseUsSection />

      {/* UK Tourist Visa Services / Who it's for */}
      <UkServicesSection />

      {/* What We Help You With Section */}
      <UkWhatWeHelpSection
        onCtaClick={() => openConsultationPopup('Tourist Visa (Holidays & Sightseeing)')}
      />

      {/* How It Works Section */}
      <UkHowItWorksSection
        onCtaClick={() => openConsultationPopup('Tourist Visa (Holidays & Sightseeing)')}
      />

      {/* Real Reviews & Testimonials Section */}
      {/* <UkReviewsSection /> */}
      <FeedbackReviewComponent />

      {/* UK Tourist Visa FAQs Section */}
      <UkFaqSection
        onContactClick={() => openConsultationPopup('Tourist Visa (Holidays & Sightseeing)')}
      />

      {/* Final CTA Banner */}
      <UkFinalCtaSection
        onConsultationClick={() => openConsultationPopup('Tourist Visa (Holidays & Sightseeing)')}
      />

      {/* Global Consultation Popup Modal */}
      <UkCardPopupForm
        isOpen={isPopupOpen}
        onClose={closeConsultationPopup}
        selectedService={popupService}
        serviceImage="/images/landmarks/Big Ben tourist places in United Kingdom UK Visa.webp"
        serviceFlag="/images/flags/gb.webp"
      />

      {/* Sticky Bottom WhatsApp Button */}
      <StickyWhatsAppButton message="Hi, I am interested in UK tourist visa consultation" />
    </div>
  );
}

