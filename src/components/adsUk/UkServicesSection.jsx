"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import { BiSupport } from 'react-icons/bi';
import UkCardPopupForm from './UkCardPopupForm';

const ukCategories = [
  {
    name: 'UK Standard Visitor Visa',
    shortName: 'United Kingdom',
    image: '/images/landmarks/Big Ben tourist places in United Kingdom UK Visa.webp',
    flag: '/images/flags/gb.webp',
    visaTypes: ['Tourist Visa', 'Business Visa'],
    processingTime: '15 working days',
    description: 'UK visa consultation with structured documentation support, checklist-based guidance, and application assistance.',
  },
  {
    name: 'Holidays & Sightseeing',
    shortName: 'Holidays & Tourism',
    image: '/images/landmarks/Big Ben tourist places in United Kingdom UK Visa.webp',
    flag: '/images/flags/gb.webp',
    visaTypes: ['Tourist Visa', 'Sightseeing'],
    processingTime: '15 working days',
    description: 'London, Scotland, the countryside and everything in between. We help you prepare a clear, realistic travel plan.',
  },
  {
    name: 'Family & Friends',
    shortName: 'Family & Friends',
    image: '/images/landmarks/Big Ben tourist places in United Kingdom UK Visa.webp',
    flag: '/images/flags/gb.webp',
    visaTypes: ['Family Visit', 'Friends Visit'],
    processingTime: '15 working days',
    description: 'Visiting relatives or loved ones in the UK. Step-by-step assistance with invitation letters and required proof.',
  },
  {
    name: 'Short Visits',
    shortName: 'Short Visits',
    image: '/images/landmarks/Big Ben tourist places in United Kingdom UK Visa.webp',
    flag: '/images/flags/gb.webp',
    visaTypes: ['Events & Weddings', 'Short Visits'],
    processingTime: '15 working days',
    description: 'Events, weddings, graduations and special occasions. Clear checklist built around your specific event dates.',
  },
];

const UkServicesSection = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCardClick = (e, category) => {
    e.preventDefault();
    setSelectedCategory(category);
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedCategory(null);
  };

  return (
    <>
      <section id="services-section" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-[50px]">
          
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              UK Tourist <span className="text-blue-600">Visa Services</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              UK visa consultation with structured documentation support, checklist-based guidance and application assistance.
            </p>
          </div>

          {/* Category Cards Grid - 4 Columns matching ads-visa */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {ukCategories.map((cat, index) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group cursor-pointer"
                onClick={(e) => handleCardClick(e, cat)}
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 h-full flex flex-col">
                  
                  {/* Image Section */}
                  <div className="relative h-48 sm:h-52 lg:h-56 overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={`${cat.name} Visa`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                    
                    {/* Category Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="flex items-center gap-3">
                        <Image
                          src={cat.flag}
                          alt="UK Flag"
                          width={36}
                          height={36}
                          className="rounded-sm shadow object-cover"
                        />
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                            {cat.shortName}
                          </h3>
                          <p className="text-sm text-blue-200">Visa Services</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Visa Types */}
                      <div className="flex flex-wrap gap-2 mb-3 min-h-[34px]">
                        {cat.visaTypes.map((type, i) => (
                          <span 
                            key={i}
                            className="inline-flex items-center gap-1.5 text-xs font-medium bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full"
                          >
                            <FaCheckCircle className="text-green-500 text-[10px]" />
                            {type}
                          </span>
                        ))}
                      </div>

                      {/* Description */}
                      <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3 min-h-[60px]">
                        {cat.description}
                      </p>
                    </div>

                    {/* Bottom Section - Processing Time & Button aligned uniformly */}
                    <div className="mt-auto pt-2">
                      {/* Processing Time */}
                      <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
                        <BiSupport className="text-blue-500 text-lg shrink-0" />
                        <span>Processing: <strong className="text-gray-700">{cat.processingTime}</strong></span>
                      </div>

                      {/* CTA Button */}
                      <button className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white py-3 px-5 rounded-xl font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2 group-hover:gap-3 whitespace-nowrap shadow-md">
                        Get Free Consultation
                        <FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-10 sm:mt-12 flex flex-wrap justify-center items-center gap-6 sm:gap-10 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <FaCheckCircle className="text-green-500" />
              <span>WhatsApp Support</span>
            </div>
            <div className="flex items-center gap-2">
              <FaCheckCircle className="text-green-500" />
              <span>Fast Processing (15 Days)</span>
            </div>
            <div className="flex items-center gap-2">
              <FaCheckCircle className="text-green-500" />
              <span>Expert UK Advisors</span>
            </div>
            <div className="flex items-center gap-2">
              <FaCheckCircle className="text-green-500" />
              <span>10+ Years Experience</span>
            </div>
          </div>

        </div>
      </section>

      {/* Popup Form Modal */}
      <UkCardPopupForm
        isOpen={isPopupOpen}
        onClose={handleClosePopup}
        selectedService={selectedCategory?.name}
        serviceImage={selectedCategory?.image}
        serviceFlag={selectedCategory?.flag}
      />
    </>
  );
};

export default UkServicesSection;

