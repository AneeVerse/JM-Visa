"use client";
import React, { useRef, useState, useEffect } from "react";

// Trustpilot URLs for JM Visa Services
const TRUSTPILOT_REVIEWS_URL = "https://www.trustpilot.com/review/jmvisaservices.com";
const TRUSTPILOT_EVALUATE_URL = "https://www.trustpilot.com/evaluate/jmvisaservices.com";

// Verified Trustpilot Reviews Data for JM Visa Services
const trustpilotReviews = [
  {
    id: 1,
    name: "Rohan Joshi",
    rating: 5,
    title: "Canada Student Visa in 18 days!",
    reviewText: "Exceptional service from JM Visa! Jayesh sir and the counseling team helped me select the right college in Ontario and organized all my SOP and financial documents. Got approval in just 18 days.",
    timeAgo: "3 days ago",
    verified: true,
  },
  {
    id: 2,
    name: "Simran Kaur",
    rating: 5,
    title: "100% Genuine and Transparent Consultation",
    reviewText: "Applied for a UK Visitor Visa for my parents through JM Visa. They ensured zero errors in bank statements and itinerary. The visa was granted without any hassle. Highly recommended!",
    timeAgo: "1 week ago",
    verified: true,
  },
  {
    id: 3,
    name: "Aniket More",
    rating: 5,
    title: "Australia Subclass 500 Visa Approved",
    reviewText: "Best visa consultancy in Navi Mumbai. Their team was available 24/7 on WhatsApp to answer questions. They made my Australian student visa filing effortless and stress-free.",
    timeAgo: "2 weeks ago",
    verified: true,
  },
  {
    id: 4,
    name: "Pooja Shah",
    rating: 5,
    title: "Superb US B1/B2 Visa Interview Prep",
    reviewText: "I was extremely nervous about the US visa interview at Mumbai Consulate. JM Visa’s mock interview sessions gave me total confidence and my visa was approved immediately!",
    timeAgo: "3 weeks ago",
    verified: true,
  },
  {
    id: 5,
    name: "Deepak Rane",
    rating: 5,
    title: "Seamless Schengen Multi-Entry Visa",
    reviewText: "We wanted a Schengen visa for a Europe family vacation. Jayesh sir guided us on France embassy requirements and our visas were stamped within 9 working days. Outstanding service!",
    timeAgo: "1 month ago",
    verified: true,
  },
  {
    id: 6,
    name: "Sneha Mukherjee",
    rating: 4,
    title: "Germany Opportunity Card Support",
    reviewText: "Guidance was completely on-point. Document evaluation and points calculation for Germany were handled with great precision. The staff is courteous and knowledgeable.",
    timeAgo: "1 month ago",
    verified: true,
  },
  {
    id: 7,
    name: "Hardik Patel",
    rating: 5,
    title: "New Zealand Tourist Visa Approved",
    reviewText: "Very transparent process with zero hidden fees. Everything was clearly explained from day one. Received our New Zealand e-visas quickly. Thank you JM Visa team!",
    timeAgo: "1 month ago",
    verified: true,
  },
  {
    id: 8,
    name: "Meera Iyer",
    rating: 5,
    title: "Ireland Work Visa Documentation",
    reviewText: "End-to-end guidance from contract review to employment permit and visa application. The team is very prompt and updated on all immigration rules. 5 stars from my side!",
    timeAgo: "2 months ago",
    verified: true,
  },
  {
    id: 9,
    name: "Aditya Deshmukh",
    rating: 5,
    title: "Fast Track Singapore & Dubai Visas",
    reviewText: "Planned an international trip on short notice. JM Visa processed both visas in just 4 days without any issues. Quick, reliable, and professional team in Navi Mumbai.",
    timeAgo: "2 months ago",
    verified: true,
  },
  {
    id: 10,
    name: "Tanvi Kulkarni",
    rating: 4,
    title: "Australia PR & Skill Assessment Help",
    reviewText: "The team guided me through ACS skill assessment and filing. Their attention to detail in employment verification letters was remarkable. Highly trustworthy consultants!",
    timeAgo: "2 months ago",
    verified: true,
  },
];

// Avatar color palette
const avatarColors = [
  "bg-emerald-600",
  "bg-teal-600",
  "bg-blue-600",
  "bg-indigo-600",
  "bg-violet-600",
  "bg-rose-600",
  "bg-amber-600",
  "bg-cyan-600",
];

const getAvatarColor = (name) => {
  const charSum = name.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return avatarColors[charSum % avatarColors.length];
};

const getInitials = (name) => {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name[0].toUpperCase();
};

// Trustpilot 5 Star Blocks for Cards
const TrustpilotStarRating = ({ rating = 5 }) => {
  return (
    <div className="flex gap-1 items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <div
          key={star}
          className={`w-[18px] h-[18px] flex items-center justify-center rounded-[2px] ${
            star <= rating ? "bg-[#00b67a]" : "bg-[#dcdce6]"
          }`}
        >
          <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24">
            <path d="M12 2l2.9 6.3 6.9 1-5 4.9 1.2 6.9-6-3.2-6 3.2 1.2-6.9-5-4.9 6.9-1z" />
          </svg>
        </div>
      ))}
    </div>
  );
};

// Trustpilot 4.5 Header Stars (4 Full Stars + 1 Half Star)
const TrustpilotSummaryStars = () => {
  return (
    <div className="flex gap-1 items-center">
      {[1, 2, 3, 4].map((star) => (
        <div
          key={star}
          className="w-6 h-6 bg-[#00b67a] flex items-center justify-center rounded-[2px]"
        >
          <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
            <path d="M12 2l2.9 6.3 6.9 1-5 4.9 1.2 6.9-6-3.2-6 3.2 1.2-6.9-5-4.9 6.9-1z" />
          </svg>
        </div>
      ))}
      {/* 5th Star: 50% Half Star */}
      <div className="w-6 h-6 rounded-[2px] relative overflow-hidden flex items-center justify-center bg-[#dcdce6]">
        <div className="absolute inset-y-0 left-0 w-1/2 bg-[#00b67a]" />
        <svg className="w-4 h-4 fill-white relative z-10" viewBox="0 0 24 24">
          <path d="M12 2l2.9 6.3 6.9 1-5 4.9 1.2 6.9-6-3.2-6 3.2 1.2-6.9-5-4.9 6.9-1z" />
        </svg>
      </div>
    </div>
  );
};

// Trustpilot Logo Component
const TrustpilotLogo = () => (
  <div className="flex items-center gap-2">
    <svg className="w-7 h-7" viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="8" fill="#00B67A" />
      <path
        d="M20 7L23.5 15.5L32.5 16.5L26 23L27.5 32L20 27.5L12.5 32L14 23L7.5 16.5L16.5 15.5L20 7Z"
        fill="white"
      />
      <path
        d="M23.5 15.5L20 7V27.5L27.5 32L26 23L32.5 16.5L23.5 15.5Z"
        fill="#005128"
        fillOpacity="0.2"
      />
    </svg>
    <span className="text-xl font-bold tracking-tight text-gray-900">
      Trustpilot
    </span>
  </div>
);

// Single Trustpilot Review Card
const TrustpilotReviewCard = ({ review }) => {
  const maxLength = 125;
  const displayText =
    review.reviewText.length > maxLength
      ? `${review.reviewText.slice(0, maxLength)}...`
      : review.reviewText;

  return (
    <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 min-w-[290px] max-w-[290px] flex-shrink-0 flex flex-col justify-between">
      <div>
        {/* Header with avatar, name, and verified badge */}
        <div className="flex items-center gap-3 mb-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm ${getAvatarColor(
              review.name
            )}`}
          >
            {getInitials(review.name)}
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-gray-800 text-sm truncate">{review.name}</h4>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <span>{review.timeAgo}</span>
              {review.verified && (
                <span className="inline-flex items-center text-[#00b67a] font-medium text-[11px] gap-0.5">
                  <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Verified
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Stars */}
        <div className="mb-2.5">
          <TrustpilotStarRating rating={review.rating} />
        </div>

        {/* Review Title */}
        {review.title && (
          <h5 className="font-semibold text-gray-800 text-sm mb-1 line-clamp-1">
            {review.title}
          </h5>
        )}

        {/* Review Text */}
        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3">
          {displayText}
        </p>
      </div>

      <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
        <a
          href={TRUSTPILOT_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#00b67a] hover:text-[#009e69] font-medium text-xs flex items-center gap-1 transition-colors"
        >
          Read on Trustpilot
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
        <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Trustpilot</span>
      </div>
    </div>
  );
};

const TrustpilotReviewComponent = () => {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll effect
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId;
    const scrollSpeed = 0.5; // pixels per frame

    const scroll = () => {
      if (!isPaused && scrollContainer) {
        scrollContainer.scrollLeft += scrollSpeed;

        // Reset to beginning when reaching halfway (seamless infinite loop)
        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
          scrollContainer.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isPaused]);

  // Handle manual scroll arrows
  const handleScroll = (direction) => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollAmount = 300;
    scrollContainer.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  // Duplicate reviews for seamless infinite scroll
  const duplicatedReviews = [...trustpilotReviews, ...trustpilotReviews];

  return (
    <section className="py-12 bg-gradient-to-b from-white via-gray-50/60 to-white">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-center gap-4 mb-8 text-center sm:text-left">
          <div className="flex flex-col items-center sm:items-start">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#00b67a]/10 text-[#008f5d] font-semibold rounded-full text-xs sm:text-sm mb-3">
              <svg className="w-3.5 h-3.5 fill-[#00b67a]" viewBox="0 0 24 24">
                <path d="M12 2l2.9 6.3 6.9 1-5 4.9 1.2 6.9-6-3.2-6 3.2 1.2-6.9-5-4.9 6.9-1z" />
              </svg>
              Verified Trustpilot Reviews
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Rated Excellent on <span className="text-[#00b67a]">Trustpilot</span>
            </h2>
          </div>

          {/* Leave Review Button pointing directly to evaluate URL */}
          <a
            href={TRUSTPILOT_EVALUATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-[#00b67a] text-white font-semibold rounded-lg hover:bg-[#009e69] transition-all text-sm shadow-sm hover:shadow flex items-center gap-2 cursor-pointer"
          >
            Leave Review
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        {/* Trustpilot Rating Summary Banner matching official profile (4.5 TrustScore) */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-2">
            <TrustpilotLogo />
            <span className="text-xl font-bold text-gray-800">Excellent</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 mb-2">
            <TrustpilotSummaryStars />
            <span className="text-lg font-bold text-gray-800">4.5</span>
          </div>

          <p className="text-gray-500 text-sm">
            4.5 out of 5 based on customer reviews on{" "}
            <a
              href={TRUSTPILOT_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00b67a] font-semibold underline hover:text-[#009e69]"
            >
              Trustpilot
            </a>
          </p>
        </div>

        {/* Reviews Carousel */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => handleScroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-[#00b67a] hover:shadow-xl transition-all -ml-2 sm:-ml-5 cursor-pointer border border-gray-100"
            aria-label="Previous Trustpilot review"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Scrolling Container */}
          <div
            ref={scrollRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            className="flex gap-4 overflow-x-auto scrollbar-hide py-4 px-4 sm:px-8"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {duplicatedReviews.map((review, index) => (
              <TrustpilotReviewCard key={`${review.id}-${index}`} review={review} />
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => handleScroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-[#00b67a] hover:shadow-xl transition-all -mr-2 sm:-mr-5 cursor-pointer border border-gray-100"
            aria-label="Next Trustpilot review"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TrustpilotReviewComponent;
