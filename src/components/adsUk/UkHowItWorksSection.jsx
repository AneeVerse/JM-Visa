"use client";

import { motion } from 'framer-motion';
import { FaPhoneVolume, FaClipboardList, FaFileCircleCheck, FaPassport } from 'react-icons/fa6';
import { FiArrowRight } from 'react-icons/fi';

const steps = [
  {
    step: "01",
    icon: FaPhoneVolume,
    title: "Free consultation",
    description: "Tell us your travel dates and purpose of visit.",
    tip: "30-min call or instant WhatsApp chat"
  },
  {
    step: "02",
    icon: FaClipboardList,
    title: "Get your checklist",
    description: "We share exactly what you need for your case.",
    tip: "Profile-based UKVI checklist"
  },
  {
    step: "03",
    icon: FaFileCircleCheck,
    title: "We verify your documents",
    description: "Everything is reviewed before submission.",
    tip: "Thorough verification & cover letter"
  },
  {
    step: "04",
    icon: FaPassport,
    title: "Apply with confidence",
    description: "We guide you through the application and biometrics appointment.",
    tip: "VFS appointment & submission tips"
  }
];

const UkHowItWorksSection = ({ onCtaClick }) => {
  return (
    <section id="how-it-works" className="py-14 sm:py-18 lg:py-20 bg-gradient-to-b from-gray-50 via-blue-50/40 to-white relative overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-[50px] relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full">
            Simple 4-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            How It <span className="text-blue-600">Works</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            From travel purpose to biometrics appointment, we make the UK visa application predictable and stress-free.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 relative flex flex-col justify-between"
              >
                {/* Step badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center text-xl shadow-md">
                    <Icon />
                  </div>
                  <span className="text-2xl sm:text-3xl font-black text-blue-100 tracking-wider">
                    {item.step}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                {/* Sub tip */}
                <div className="pt-3 border-t border-gray-100 text-xs font-semibold text-blue-600">
                  {item.tip}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="mt-12 text-center">
          <button
            onClick={onCtaClick}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
          >
            <span>Start Step 1: Get Free Consultation</span>
            <FiArrowRight />
          </button>
        </div>

      </div>
    </section>
  );
};

export default UkHowItWorksSection;

