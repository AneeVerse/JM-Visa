"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

const faqs = [
  {
    question: "How long can I stay in the UK on a tourist visa?",
    answer: "A standard visit visa usually allows stays of up to 6 months. The exact duration depends on your application and travel purpose."
  },
  {
    question: "Can I get a long-term UK visit visa?",
    answer: "Longer-validity visit visas (for example 2, 5 or 10 years) are available to some applicants, with each stay still limited to 6 months. We'll tell you what suits your travel pattern."
  },
  {
    question: "What documents will I need?",
    answer: "It depends on your profile and purpose of travel. In general: passport, photographs, proof of funds, employment or business details, and a travel plan. We give you a checklist built around your case."
  },
  {
    question: "Do I need to visit a visa application centre?",
    answer: "Yes. Applicants usually give biometrics (fingerprints and a photo) at a visa application centre. We help you book it and prepare."
  },
  {
    question: "Can I work or study on a tourist visa?",
    answer: "No. A visit visa is for tourism, family visits and short trips. If you're planning to study or work, speak to us about the right visa."
  },
  {
    question: "Do you guarantee visa approval?",
    answer: "No. We're an independent consultancy, and final decisions are made by the relevant authorities. What we do is help you apply with a complete, well-prepared file."
  }
];

const UkFaqSection = ({ onContactClick }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(prev => prev === index ? -1 : index);
  };

  return (
    <section id="faqs" className="py-14 sm:py-18 lg:py-20 bg-white">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-[50px]">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            UK Tourist Visa <span className="text-blue-600">FAQs</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Clear answers to frequent questions regarding UK standard visitor visas, validity, biometrics, and requirements.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-blue-300 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 shadow-md'
                    : 'border-gray-200/90 bg-white hover:border-gray-300 shadow-sm'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-gray-900 text-base sm:text-lg flex items-center gap-3">
                    <span className="text-blue-600 text-sm font-black">Q{index + 1}.</span>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    <FiChevronDown className="text-lg" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 text-gray-700 text-sm sm:text-base leading-relaxed border-t border-blue-100/60">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Have more questions banner */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-600">
            Have questions about your travel plans or financial requirements?{" "}
            <button
              onClick={onContactClick}
              className="text-blue-600 font-bold hover:underline"
            >
              Ask our UK consultants directly
            </button>
          </p>
        </div>

      </div>
    </section>
  );
};

export default UkFaqSection;

