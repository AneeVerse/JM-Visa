"use client";

import { useState, useCallback } from 'react';
import Script from 'next/script';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import AdsSchengenHero from '../../../components/adsSchengen/AdsSchengenHero';
import SchengenDestinationsSection from '../../../components/adsSchengen/SchengenDestinationsSection';
import SchengenWhatWeHelpSection from '../../../components/adsSchengen/SchengenWhatWeHelpSection';
import SchengenHowItWorksSection from '../../../components/adsSchengen/SchengenHowItWorksSection';
import SchengenWhyChooseUsSection from '../../../components/adsSchengen/SchengenWhyChooseUsSection';
import SchengenReviewsSection from '../../../components/adsSchengen/SchengenReviewsSection';
import SchengenFaqSection from '../../../components/adsSchengen/SchengenFaqSection';
import SchengenFinalCtaSection from '../../../components/adsSchengen/SchengenFinalCtaSection';
import SchengenCardPopupForm from '../../../components/adsSchengen/SchengenCardPopupForm';
import VisitorTracker from '../../../components/common/VisitorTracker';

export default function AdsSchengenPage() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [popupCountry, setPopupCountry] = useState('Schengen (Europe)');

  const scrollToDestinations = useCallback(() => {
    const destSection = document.getElementById('destinations-section');
    if (destSection) {
      destSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const openConsultationPopup = useCallback((country = 'Schengen (Europe)') => {
    setPopupCountry(country);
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
      <Script id="google-ads-tag-schengen" strategy="afterInteractive">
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
      <AdsSchengenHero
        onBookingClick={() => openConsultationPopup('Schengen (Europe)')}
        onViewDestinationsClick={scrollToDestinations}
      />

      {/* Why Choose JM Visa Services Section */}
      <SchengenWhyChooseUsSection />

      {/* Choose Your Destination Section (Schengen, Germany, France, Switzerland) */}
      <SchengenDestinationsSection />

      {/* What We Help You With Section */}
      <SchengenWhatWeHelpSection
        onCtaClick={() => openConsultationPopup('Schengen (Europe)')}
      />

      {/* How It Works Section */}
      <SchengenHowItWorksSection
        onCtaClick={() => openConsultationPopup('Schengen (Europe)')}
      />

      {/* Real Reviews & Testimonials Section */}
      <SchengenReviewsSection />

      {/* Schengen Visa FAQs Section */}
      <SchengenFaqSection
        onContactClick={() => openConsultationPopup('Schengen (Europe)')}
      />

      {/* Final CTA Banner */}
      <SchengenFinalCtaSection
        onConsultationClick={() => openConsultationPopup('Schengen (Europe)')}
      />

      {/* Global Consultation Popup Modal */}
      <SchengenCardPopupForm
        isOpen={isPopupOpen}
        onClose={closeConsultationPopup}
        selectedCountry={popupCountry}
        countryImage={
          popupCountry === 'France'
            ? '/images/landmarks/Eiffel Tower in France Visa.webp'
            : popupCountry === 'Switzerland'
            ? '/images/landmarks/Matterhorn tourist places in Switzerland Visa.webp'
            : popupCountry === 'Germany'
            ? '/images/landmarks/Brandenburg Gate in Germany Visa.webp'
            : '/images/landmarks/Colosseum in Italy Visa.webp'
        }
        countryFlag={
          popupCountry === 'France'
            ? '/images/flags/fr.webp'
            : popupCountry === 'Switzerland'
            ? '/images/flags/ch.webp'
            : popupCountry === 'Germany'
            ? '/images/flags/de.webp'
            : '/images/flags/eu.png'
        }
      />

      {/* Mobile Sticky Quick CTA Bar for High Ads Conversion */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 px-4 py-2.5 flex items-center justify-between gap-3 sm:hidden shadow-2xl">
        <a
          href="https://wa.me/919321315524?text=Hi%2C%20I%20am%20interested%20in%20Schengen%20visa%20consultation"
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
          onClick={() => openConsultationPopup('Schengen (Europe)')}
          className="flex-1 bg-indigo-600 text-white font-bold py-2.5 px-3 rounded-xl text-xs shadow text-center"
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}

