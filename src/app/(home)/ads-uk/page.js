"use client";

import { useState, useCallback } from 'react';
import Script from 'next/script';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import AdsUkHero from '../../../components/adsUk/AdsUkHero';
import UkServicesSection from '../../../components/adsUk/UkServicesSection';
import UkWhatWeHelpSection from '../../../components/adsUk/UkWhatWeHelpSection';
import UkHowItWorksSection from '../../../components/adsUk/UkHowItWorksSection';
import UkWhyChooseUsSection from '../../../components/adsUk/UkWhyChooseUsSection';
import UkReviewsSection from '../../../components/adsUk/UkReviewsSection';
import UkFaqSection from '../../../components/adsUk/UkFaqSection';
import UkFinalCtaSection from '../../../components/adsUk/UkFinalCtaSection';
import UkCardPopupForm from '../../../components/adsUk/UkCardPopupForm';
import VisitorTracker from '../../../components/common/VisitorTracker';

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
    <div className="min-h-screen overflow-x-hidden bg-white text-gray-900">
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
      <UkReviewsSection />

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

      {/* Mobile Sticky Quick CTA Bar for High Ads Conversion */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 px-4 py-2.5 flex items-center justify-between gap-3 sm:hidden shadow-2xl">
        <a
          href="https://wa.me/919321315524?text=Hi%2C%20I%20am%20interested%20in%20UK%20tourist%20visa%20consultation"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-600 text-white font-bold py-2.5 px-3 rounded-xl text-xs shadow"
        >
          <FaWhatsapp className="text-base" />
          <span>WhatsApp</span>
        </a>
        <a
          href="tel:+919321315524"
          className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white font-bold py-2.5 px-3 rounded-xl text-xs shadow"
        >
          <FaPhoneAlt className="text-xs" />
          <span>Call Us</span>
        </a>
        <button
          onClick={() => openConsultationPopup('Tourist Visa (Holidays & Sightseeing)')}
          className="flex-1 bg-indigo-600 text-white font-bold py-2.5 px-3 rounded-xl text-xs shadow text-center"
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}

