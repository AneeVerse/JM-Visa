"use client";

import { motion } from 'framer-motion';
import { FaRoute, FaListCheck, FaFileCircleCheck, FaUserTie, FaShieldHalved } from 'react-icons/fa6';
import { FiCheck } from 'react-icons/fi';

const helpPoints = [
  {
    icon: FaRoute,
    iconColor: "text-blue-600 bg-blue-50 border-blue-200",
    title: "Itinerary planning",
    description: "A clear, realistic travel plan that matches your visa purpose.",
    highlights: ["Day-by-day travel schedule", "Entry & exit alignment", "Multi-country stays"]
  },
  {
    icon: FaListCheck,
    iconColor: "text-emerald-600 bg-emerald-50 border-emerald-200",
    title: "Document checklist",
    description: "A simple list based on your profile, so you know exactly what to arrange.",
    highlights: ["Personalised to your profile", "Zero confusion", "Job / business specific"]
  },
  {
    icon: FaFileCircleCheck,
    iconColor: "text-purple-600 bg-purple-50 border-purple-200",
    title: "Document verification",
    description: "We check every paper before you submit, to avoid small mistakes that cause delays.",
    highlights: ["Bank statement review", "Format checking", "Cover letter validation"]
  },
  {
    icon: FaUserTie,
    iconColor: "text-amber-600 bg-amber-50 border-amber-200",
    title: "Application guidance",
    description: "Step-by-step help from the form to the appointment.",
    highlights: ["Official portal assistance", "Appointment booking guidance", "VFS/TLS submission tips"]
  },
  {
    icon: FaShieldHalved,
    iconColor: "text-rose-600 bg-rose-50 border-rose-200",
    title: "Travel insurance and booking support",
    description: "Help with the supporting documents Schengen applications ask for.",
    highlights: ["€30,000 compliant coverage", "Flight reservation guidance", "Hotel booking assistance"]
  }
];

const SchengenWhatWeHelpSection = ({ onCtaClick }) => {
  return (
    <section id="what-we-help" className="py-14 sm:py-18 lg:py-20 bg-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl -translate-y-1/2 pointer-events-none"></div>

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-[50px] relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            What We <span className="text-blue-600">Help You With</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive support at every stage to ensure your Schengen visa file is accurate, complete, and well-organized.
          </p>
        </div>

        {/* 5 Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {helpPoints.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-xl sm:text-2xl border ${item.iconColor} mb-5 shadow-sm shrink-0`}>
                    <Icon />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 space-y-2">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-center text-xs text-gray-700">
                      <FiCheck className="text-green-600 mr-2 shrink-0 font-bold" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Sub-CTA strip */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-600 mb-3">
            Have questions about your specific documents or itinerary?
          </p>
          <button
            onClick={onCtaClick}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-50 text-blue-700 font-bold text-sm hover:bg-blue-100 transition-all border border-blue-200"
          >
            <span>Ask a Schengen Specialist</span>
            <span className="text-blue-500">→</span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default SchengenWhatWeHelpSection;

