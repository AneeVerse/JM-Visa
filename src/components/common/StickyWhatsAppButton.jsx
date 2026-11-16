"use client";

import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const StickyWhatsAppButton = ({
  phoneNumber = "919321315524",
  message = "Hi, I am interested in visa consultation",
  className = "",
}) => {
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <aside
      aria-label="WhatsApp quick contact"
      className="fixed bottom-3 left-4 right-4 sm:bottom-5 sm:left-auto sm:right-6 z-50 flex justify-center pointer-events-none"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`pointer-events-auto w-full sm:w-auto flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.98] text-white font-bold py-3.5 px-6 rounded-2xl shadow-xl shadow-green-950/25 hover:shadow-2xl transition-all duration-300 text-base sm:text-lg group ${className}`}
      >
        <FaWhatsapp className="text-2xl sm:text-3xl text-white group-hover:scale-110 transition-transform duration-200" />
        <span>Chat on WhatsApp</span>
      </a>
    </aside>
  );
};

export default StickyWhatsAppButton;

