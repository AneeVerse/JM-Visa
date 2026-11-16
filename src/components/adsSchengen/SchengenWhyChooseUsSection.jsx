"use client";

import { motion } from 'framer-motion';
import { FaUserTie, FaGlobe, FaClock, FaWhatsapp } from 'react-icons/fa';

const features = [
  {
    icon: FaUserTie,
    iconColor: "text-blue-600 bg-blue-50",
    title: "Expert Advisors",
    description: "Experienced consultants with clear, step-by-step guidance for your travel category."
  },
  {
    icon: FaGlobe,
    iconColor: "text-emerald-600 bg-emerald-50",
    title: "Multi-Country Support",
    description: "Schengen, UK, USA, Australia and more under one roof."
  },
  {
    icon: FaClock,
    iconColor: "text-purple-600 bg-purple-50",
    title: "Fast Turnaround",
    description: "Prompt document verification so your application doesn't get delayed."
  },
  {
    icon: FaWhatsapp,
    iconColor: "text-green-600 bg-green-50",
    title: "WhatsApp Support",
    description: "Quick answers and real-time updates, whenever you need them."
  }
];

const SchengenWhyChooseUsSection = () => {
  return (
    <section id="why-choose-us" className="py-14 sm:py-18 bg-white">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-[50px]">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full">
            Our Commitment
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            Why Choose <span className="text-blue-600">JM Visa Services?</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Transparent, professional guidance for Schengen visa applicants with responsive end-to-end assistance.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 sm:p-7 rounded-2xl border border-gray-200/90 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-center flex flex-col items-center"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 ${feature.iconColor} shadow-sm`}>
                  <Icon />
                </div>
                <h4 className="font-bold text-gray-900 text-lg mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default SchengenWhyChooseUsSection;

