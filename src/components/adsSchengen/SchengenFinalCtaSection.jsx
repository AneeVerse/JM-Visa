"use client";

import { FaWhatsapp, FaPhoneAlt, FaPlane } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';

const SchengenFinalCtaSection = ({ onConsultationClick }) => {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-[50px] mb-14 sm:mb-18">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 shadow-2xl">
        
        {/* Background Decorative Circles */}
        <div className="absolute inset-0 opacity-10 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white rounded-full opacity-50"></div>
        </div>

        <div className="relative z-10 p-6 sm:p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            
            {/* Left Content */}
            <div className="flex-1 text-white w-full lg:w-auto">
              <div className="mb-4">
                <span className="inline-block text-xs uppercase tracking-wider font-bold bg-white/20 text-white px-3 py-1 rounded-full mb-3">
                  Schengen Visa Consultation
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-3 text-center lg:text-left leading-tight">
                  Not sure where to start?
                </h3>
                <p className="text-blue-100 text-sm sm:text-base lg:text-lg leading-relaxed text-center lg:text-left max-w-2xl">
                  Our consultants can help you pick the right visa type and next steps based on your destination and purpose of travel.
                </p>
              </div>

              <div className="mb-6 text-center lg:text-left">
                <p className="text-white font-semibold text-xs sm:text-sm mb-1 uppercase tracking-wider">
                  Get In Touch Directly
                </p>
                <p className="text-blue-100 text-xs sm:text-sm">
                  Email: <a href="mailto:info@jmvisaservices.com" className="underline hover:text-white">info@jmvisaservices.com</a> &amp; Phone:{" "}
                  <a href="tel:+919321315524" className="hover:text-white font-medium">+91 9321315524</a> /{" "}
                  <a href="tel:+918591070718" className="hover:text-white font-medium">+91 8591070718</a>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={onConsultationClick}
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base min-w-[170px]"
                >
                  <span>Get Free Consultation</span>
                  <FiArrowRight className="ml-2 text-base" />
                </button>
                <a
                  href="https://wa.me/919321315524?text=Hi%2C%20I%20need%20assistance%20with%20my%20Schengen%20visa%20application"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base min-w-[160px]"
                >
                  <FaWhatsapp className="mr-2 text-xl" />
                  Chat on WhatsApp
                </a>
                <a
                  href="tel:+919321315524"
                  className="inline-flex items-center justify-center px-6 py-3 bg-blue-800 text-white font-bold rounded-xl hover:bg-blue-900 transition-all duration-300 border border-white/30 shadow-lg hover:shadow-xl text-sm sm:text-base min-w-[140px]"
                >
                  <FaPhoneAlt className="mr-2 text-sm" />
                  Call Support
                </a>
              </div>
            </div>

            {/* Right Airplane Floating Badge */}
            <div className="hidden lg:flex flex-shrink-0">
              <div className="relative">
                <div className="w-24 h-24 xl:w-28 xl:h-28 bg-white rounded-full flex items-center justify-center shadow-2xl">
                  <FaPlane className="text-blue-600 text-4xl xl:text-5xl transform rotate-12" />
                </div>
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-white rounded-full opacity-80"></div>
                <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-white rounded-full opacity-60"></div>
                <div className="absolute top-1/2 -right-3 w-2 h-2 bg-white rounded-full opacity-40"></div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default SchengenFinalCtaSection;

