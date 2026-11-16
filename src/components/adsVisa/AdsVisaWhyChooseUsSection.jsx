"use client";

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUserTie, FaGlobe, FaClock, FaWhatsapp } from 'react-icons/fa';

const features = [
  {
    icon: FaUserTie,
    iconColor: "text-blue-600 bg-blue-50",
    title: "Expert Advisors",
    description: "Experienced consultants providing clear, step-by-step guidance tailored to your travel category."
  },
  {
    icon: FaGlobe,
    iconColor: "text-emerald-600 bg-emerald-50",
    title: "100+ Countries",
    description: "Consultation support for UK, USA, Schengen Europe, Canada, Australia, and worldwide destinations."
  },
  {
    icon: FaClock,
    iconColor: "text-purple-600 bg-purple-50",
    title: "Fast Turnaround",
    description: "Prompt document verification and timely processing to prevent delays in your application."
  },
  {
    icon: FaWhatsapp,
    iconColor: "text-green-600 bg-green-50",
    title: "WhatsApp Support",
    description: "Dedicated WhatsApp support for fast answers and real-time updates on your consultation."
  }
];

const AdsVisaWhyChooseUsSection = () => {
  const scrollRef = useRef(null);

  // Mouse drag-to-scroll state for desktop testing
  const isMouseDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftStartRef = useRef(0);
  const hasDraggedRef = useRef(false);

  const handleMouseDown = (e) => {
    if (e.button !== 0 || !scrollRef.current) return;
    if (window.innerWidth >= 640) return;
    isMouseDownRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeftStartRef.current = scrollRef.current.scrollLeft;
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isMouseDownRef.current || !scrollRef.current) return;
      const x = e.pageX - scrollRef.current.offsetLeft;
      const walk = (x - startXRef.current) * 1.2;
      if (!hasDraggedRef.current && Math.abs(x - startXRef.current) > 5) {
        hasDraggedRef.current = true;
      }
      if (hasDraggedRef.current) {
        e.preventDefault();
        scrollRef.current.scrollLeft = scrollLeftStartRef.current - walk;
      }
    };

    const handleMouseUp = () => {
      if (!isMouseDownRef.current) return;
      isMouseDownRef.current = false;
      setTimeout(() => {
        hasDraggedRef.current = false;
      }, 50);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <section id="why-choose-us" className="py-14 sm:py-18 bg-white relative z-30">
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
            Transparent, professional guidance for visa applicants with step-by-step assistance.
          </p>
        </div>

        {/* Feature Cards - Horizontal scroll on mobile (<sm), 4-col grid on desktop (sm+) */}
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto overflow-y-hidden sm:overflow-visible py-3 sm:py-0 scroll-smooth hide-scrollbar snap-x snap-mandatory sm:snap-none cursor-grab active:cursor-grabbing sm:cursor-default"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-white p-6 sm:p-7 rounded-2xl border border-gray-200/90 shadow-md sm:hover:shadow-xl sm:hover:-translate-y-1.5 transition-all duration-300 text-center flex flex-col items-center flex-shrink-0 w-[270px] xs:w-[285px] sm:w-auto snap-start self-stretch justify-start"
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
          {/* Right edge spacer so the last card has breathing room on mobile */}
          <div className="w-1 flex-shrink-0 sm:hidden" aria-hidden="true" />
        </div>

      </div>
    </section>
  );
};

export default AdsVisaWhyChooseUsSection;
