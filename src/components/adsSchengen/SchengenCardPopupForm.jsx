"use client";

import { useState, useEffect } from 'react';
import { BiSupport, BiCheckShield, BiTask, BiX } from 'react-icons/bi';
import { FiArrowRight } from 'react-icons/fi';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CountryCodeDropdown from '../common/CountryCodeDropdown';
import Image from 'next/image';
import useGeoLocation from '../../hooks/useGeoLocation';

const SchengenCardPopupForm = ({ isOpen, onClose, selectedCountry, countryImage, countryFlag }) => {
  const userGeo = useGeoLocation();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    countryCode: '+91',
    country: selectedCountry || 'Schengen (Europe)',
    visaType: 'Tourist Visa',
    formSource: 'ads-schengen-popup'
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isAccepted, setIsAccepted] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        countryCode: '+91',
        country: selectedCountry || 'Schengen (Europe)',
        visaType: 'Tourist Visa',
        formSource: 'ads-schengen-popup'
      });
      setErrors({});
      setIsAccepted(true);
    }
  }, [isOpen, selectedCountry]);

  const visaTypes = [
    "Tourist Visa",
    "Business Visa",
    "End-to-End Visa Assistance",
    "Itinerary & Hotel Booking",
    "Travel Insurance Guidance"
  ];

  const schengenCountries = [
    "Schengen (Europe)",
    "Germany",
    "France",
    "Switzerland",
    "Italy",
    "Spain",
    "Austria",
    "Netherlands",
    "Greece",
    "Portugal",
    "Belgium",
    "Sweden",
    "Norway",
    "Denmark",
    "Finland",
    "Other Schengen Country"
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
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number (10-15 digits)';
    }

    if (!formData.visaType) {
      newErrors.visaType = 'Please select a visa type';
    }

    if (!formData.country) {
      newErrors.country = 'Please select a country';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const handleCountryCodeChange = (code) => {
    setFormData({
      ...formData,
      countryCode: code
    });
  };

  const handleCheckboxChange = () => {
    setIsAccepted(!isAccepted);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAccepted) {
      toast.error('Please accept the terms and conditions');
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const fullPhoneNumber = `${formData.countryCode} ${formData.phone}`;
      const googleSheetsPhone = `${formData.countryCode.replace('+', '')}${formData.phone}`;

      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          phone: fullPhoneNumber,
          googleSheetsPhone: googleSheetsPhone,
          country: formData.country,
          visaType: formData.visaType,
          from: "ads-schengen",
          fromCategory: "ads-schengen-popup",
          pageLink: typeof window !== 'undefined' ? window.location.href : '',
          pageName: `Schengen Ads Popup - ${formData.country}`,
          userLocation: userGeo ? `${userGeo.city}, ${userGeo.region}, ${userGeo.country}` : 'Unknown',
          userPincode: userGeo ? userGeo.pincode : 'Unknown',
          userIp: userGeo ? userGeo.ip : 'Unknown'
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit form');
      }

      sessionStorage.setItem('formSubmitted', 'true');
      localStorage.setItem('lastFormSubmit', String(Date.now()));
      window.location.href = '/ads-visa-thankyou';

    } catch (error) {
      toast.error(error.message || 'Failed to submit form. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        className={"mt-[70px] z-[60]"}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <div className="fixed inset-0 bg-black/60 backdrop-blur-[4px] z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto" onClick={onClose}>
        <div
          className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col lg:flex-row relative my-auto max-h-[92vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 hover:text-black border border-gray-300 transition-colors shadow-sm focus:outline-none cursor-pointer"
            aria-label="Close modal"
          >
            <BiX className="text-xl sm:text-2xl" />
          </button>

          {/* Left Visual Section */}
          <div className="hidden lg:block lg:w-2/5 relative overflow-hidden bg-blue-900">
            {countryImage && (
              <Image
                src={countryImage}
                alt={selectedCountry || 'Schengen Country'}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/95 via-blue-900/60 to-transparent"></div>
            <div className="relative h-full p-8 flex flex-col justify-end text-white">
              <div className="flex items-center gap-3 mb-3">
                {countryFlag && (
                  <Image
                    src={countryFlag}
                    alt={selectedCountry || 'Flag'}
                    width={36}
                    height={36}
                    className="rounded shadow"
                  />
                )}
                <h3 className="text-2xl font-bold">{selectedCountry || 'Schengen Visa'}</h3>
              </div>
              <p className="mb-6 text-blue-100 text-sm leading-relaxed">
                Expert Schengen visa consultation for Germany, France & Switzerland. Clear checklists, itinerary planning, and document verification.
              </p>
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-center">
                  <div className="p-1.5 bg-white/20 rounded-full mr-3 shrink-0">
                    <BiCheckShield className="text-base" />
                  </div>
                  <span>Document Checklist & Verification</span>
                </div>
                <div className="flex items-center">
                  <div className="p-1.5 bg-white/20 rounded-full mr-3 shrink-0">
                    <BiTask className="text-base" />
                  </div>
                  <span>Realistic Itinerary Planning</span>
                </div>
                <div className="flex items-center">
                  <div className="p-1.5 bg-white/20 rounded-full mr-3 shrink-0">
                    <BiSupport className="text-base" />
                  </div>
                  <span>Fast WhatsApp & Phone Support</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Section */}
          <div className="w-full lg:w-3/5 p-5 sm:p-7 md:p-8 overflow-y-auto">
            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                Schengen Visa Consultation
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-2">
                Apply for {selectedCountry || 'Schengen'} Visa
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                Fill in your details below and our Schengen visa experts will connect with you promptly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter first name"
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                      errors.firstName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {errors.firstName && <p className="text-red-500 text-xs mt-0.5">{errors.firstName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter last name"
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                      errors.lastName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {errors.lastName && <p className="text-red-500 text-xs mt-0.5">{errors.lastName}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  className={`w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                    errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-0.5">{errors.email}</p>}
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
                {errors.phone && <p className="text-red-500 text-xs mt-0.5">{errors.phone}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Primary Destination *</label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                  >
                    {schengenCountries.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Visa Type *</label>
                  <select
                    name="visaType"
                    value={formData.visaType}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                  >
                    {visaTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-1">
                <label className="flex items-start text-xs text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAccepted}
                    onChange={handleCheckboxChange}
                    className="mt-0.5 mr-2 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>
                    I agree to the terms and privacy policy. I consent to receive consultation calls/WhatsApp messages from JM Visa Services.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center text-sm disabled:opacity-60"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Submitting Request...</span>
                  </div>
                ) : (
                  <>
                    <span>Get Free Schengen Consultation</span>
                    <FiArrowRight className="ml-2 text-base" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default SchengenCardPopupForm;

