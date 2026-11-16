"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaCheckCircle, FaLock, FaShieldAlt } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CountryCodeDropdown from '../common/CountryCodeDropdown';
import useGeoLocation from '../../hooks/useGeoLocation';

const AdsSchengenHero = ({ onBookingClick, onViewDestinationsClick }) => {
  const userGeo = useGeoLocation();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    countryCode: '+91',
    country: 'Schengen (Europe)',
    visaType: 'Tourist Visa',
    formSource: 'ads-schengen-hero'
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isAccepted, setIsAccepted] = useState(true);

  const schengenOptions = [
    "Schengen (Europe)",
    "Germany",
    "France",
    "Switzerland",
    "Italy",
    "Spain",
    "Austria",
    "Netherlands",
    "Other Schengen Country"
  ];

  const visaTypes = [
    "Tourist Visa",
    "Business Visa",
    "End-to-End Visa Assistance"
  ];

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10,15}$/;

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Valid phone is required (10-15 digits)';
    }

    if (!formData.country) {
      newErrors.country = 'Destination is required';
    }

    if (!formData.visaType) {
      newErrors.visaType = 'Visa type is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCountryCodeChange = (code) => {
    setFormData(prev => ({ ...prev, countryCode: code }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAccepted) {
      toast.error('Please accept the terms and conditions');
      return;
    }

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const fullPhoneNumber = `${formData.countryCode} ${formData.phone}`;
      const googleSheetsPhone = `${formData.countryCode.replace('+', '')}${formData.phone}`;

      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          phone: fullPhoneNumber,
          googleSheetsPhone: googleSheetsPhone,
          country: formData.country,
          visaType: formData.visaType,
          from: "ads-schengen",
          fromCategory: "ads-schengen-hero",
          pageLink: typeof window !== 'undefined' ? window.location.href : '',
          pageName: 'Schengen Visa Ads Landing Page',
          userLocation: userGeo ? `${userGeo.city}, ${userGeo.region}, ${userGeo.country}` : 'Unknown',
          userPincode: userGeo ? userGeo.pincode : 'Unknown',
          userIp: userGeo ? userGeo.ip : 'Unknown'
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit form');
      }

      sessionStorage.setItem('formSubmitted', 'true');
      localStorage.setItem('lastFormSubmit', String(Date.now()));
      window.location.href = '/ads-visa-thankyou';
    } catch (error) {
      toast.error(error.message || 'Submission failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full min-h-screen min-h-[100dvh] flex items-center bg-gradient-to-r from-blue-50/90 via-indigo-50/70 to-purple-50/80 pt-[95px] sm:pt-[105px] lg:pt-[115px] pb-12 sm:pb-16 lg:pb-20 overflow-hidden">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        className={"mt-[70px]"}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
      />

      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-[50px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          
          {/* Left Content Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col space-y-6 lg:col-span-7 text-center lg:text-left"
          >
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-800 text-xs sm:text-sm font-semibold mx-auto lg:mx-0 w-fit">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              Europe Travel &amp; Business Visa Specialists
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[44px] xl:text-[50px] font-black text-gray-900 leading-[1.18] tracking-tight">
              <span className="text-blue-600">Schengen Visa Consultation</span> for Germany, France &amp; Switzerland
            </h1>

            {/* Subheading text */}
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Planning a trip to Europe? We guide you through the Schengen visa process with itinerary planning, clear checklists and careful document verification. Simple steps. Fast WhatsApp support. Independent consultancy; no approval guarantees. Final decisions are made by the relevant authorities.
            </p>

            {/* Trust strip */}
            <div className="pt-1">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 text-center lg:text-left">
                Trusted by 5,000+ Travellers
              </p>
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-4 justify-center lg:justify-start text-xs sm:text-sm text-gray-800 font-medium max-w-sm sm:max-w-none mx-auto lg:mx-0">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 bg-white/80 backdrop-blur-sm px-2.5 sm:px-3 py-1.5 rounded-xl sm:rounded-full border border-gray-200 shadow-sm text-center sm:text-left">
                  <FaWhatsapp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500 shrink-0" />
                  <span className="truncate">WhatsApp Support</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-1.5 bg-white/80 backdrop-blur-sm px-2.5 sm:px-3 py-1.5 rounded-xl sm:rounded-full border border-gray-200 shadow-sm text-center sm:text-left">
                  <FaCheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
                  <span className="truncate">Quick Response</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-1.5 bg-white/80 backdrop-blur-sm px-2.5 sm:px-3 py-1.5 rounded-xl sm:rounded-full border border-gray-200 shadow-sm text-center sm:text-left">
                  <FaShieldAlt className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-600 shrink-0" />
                  <span className="truncate">10+ Years Experience</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-1.5 bg-white/80 backdrop-blur-sm px-2.5 sm:px-3 py-1.5 rounded-xl sm:rounded-full border border-gray-200 shadow-sm text-center sm:text-left">
                  <FaCheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
                  <span className="truncate">Multi-Country Support</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 justify-center lg:justify-start pt-2 w-full max-w-lg sm:max-w-none mx-auto lg:mx-0">
              <button
                onClick={onBookingClick}
                className="flex-1 sm:flex-none w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-7 sm:px-8 py-3.5 rounded-full hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl font-bold text-sm sm:text-base text-center flex items-center justify-center gap-2"
              >
                <span>Get Free Consultation</span>
                <FiArrowRight className="text-lg" />
              </button>
              <button
                onClick={onViewDestinationsClick}
                className="flex-1 sm:flex-none w-full sm:w-auto bg-white text-blue-700 border-2 border-blue-600 px-7 sm:px-8 py-3.5 rounded-full hover:bg-blue-50 transition-all shadow-md hover:shadow-lg font-bold text-sm sm:text-base text-center"
              >
                View Destinations
              </button>
            </div>
          </motion.div>

          {/* Right Form Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-full lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-7 border border-gray-100 relative">
              <div className="mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md">
                  Fast Response Within 30 Mins
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-2">
                  Get Free Consultation
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  Start your Schengen visa process with clear checklists &amp; verification.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="First name"
                      className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                        errors.firstName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                    />
                    {errors.firstName && <p className="text-red-500 text-[11px] mt-0.5">{errors.firstName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last name"
                      className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                        errors.lastName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                      }`}
                    />
                    {errors.lastName && <p className="text-red-500 text-[11px] mt-0.5">{errors.lastName}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                      errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-[11px] mt-0.5">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number *</label>
                  <div className="flex gap-2">
                    <div className="w-28 shrink-0">
                      <CountryCodeDropdown
                        value={formData.countryCode}
                        onChange={handleCountryCodeChange}
                        height="h-[38px]"
                        borderColor="border-gray-300"
                      />
                    </div>
                    <div className="flex-1">
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit number"
                        className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                          errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300'
                        }`}
                      />
                    </div>
                  </div>
                  {errors.phone && <p className="text-red-500 text-[11px] mt-0.5">{errors.phone}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Destination *</label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-gray-900"
                    >
                      {schengenOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Visa Type *</label>
                    <select
                      name="visaType"
                      value={formData.visaType}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white text-gray-900"
                    >
                      {visaTypes.map((vt) => (
                        <option key={vt} value={vt}>{vt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-1">
                  <label className="flex items-start text-[11px] text-gray-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAccepted}
                      onChange={() => setIsAccepted(!isAccepted)}
                      className="mt-0.5 mr-2 rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span>
                      I agree to the terms &amp; privacy policy and authorise JM Visa experts to contact me.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center text-sm disabled:opacity-60"
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Submitting...</span>
                    </div>
                  ) : (
                    <>
                      <span>Get Free Consultation</span>
                      <FiArrowRight className="ml-2 text-base" />
                    </>
                  )}
                </button>
              </form>

              <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-gray-100 text-[11px] text-gray-500">
                <span className="flex items-center gap-1">
                  <FaLock className="text-gray-400" /> 100% Confidential
                </span>
                <span>•</span>
                <span>No Approval Guarantees</span>
                <span>•</span>
                <span>Official Processing</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default AdsSchengenHero;

