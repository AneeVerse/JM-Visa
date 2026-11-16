"use client";

import { motion } from 'framer-motion';
import { FaStar, FaGoogle, FaCheckCircle, FaQuoteLeft } from 'react-icons/fa';

const GOOGLE_REVIEWS_URL = "https://www.google.com/search?sca_esv=dc45e1216515a3e4&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOWcASMpi_iFzJwBTO1xqYyXBvpMKj_shiX3SpZSmIv_RrTfkPSO2aJQbsNNqSoHEiBIMjE1fzgSGFzkJOIqqe1FBSOFlo0f67myZ7xPdC6TJiotkV50nPjJVGv9ELeSgvB6dLAs6B3Dys3LVgi0gZKNR34fA&q=JM+Visa+%7C+Study+Abroad+%26+Visa+Services+in+Navi+Mumbai+Reviews&sa=X&ved=2ahUKEwiU49qM3bySAxWVSGwGHTqPKjgQ0bkNegQIIBAH&biw=1536&bih=730&dpr=1.25&aic=0#lrd=0x4f174af374b22233:0x39a66841cc7cfdd5,3,,,,";

const featuredReviews = [
  {
    name: "Sneha Kulkarni",
    category: "Germany Family Visit Visa",
    rating: 5,
    timeAgo: "2 months ago",
    reviewText: "JM Visa is the best! They helped my entire family get visit visas for Germany. Very transparent pricing and no hidden charges. Jayesh sir personally handled our case.",
    avatarBg: "bg-purple-600"
  },
  {
    name: "Kavita Nair",
    category: "Multi-Country Schengen Visa",
    rating: 5,
    timeAgo: "1 month ago",
    reviewText: "Best visa consultancy experience! Got my Schengen visa for multiple European countries. JM Visa team prepared everything perfectly and visa approved in just 10 days.",
    avatarBg: "bg-blue-600"
  },
  {
    name: "Vikram Singh",
    category: "Tourist & Business Travel",
    rating: 5,
    timeAgo: "1 month ago",
    reviewText: "Professional and reliable! Applied for visa through JM Visa and got it approved. Their documentation checklist and interview preparation were very helpful. Highly recommend!",
    avatarBg: "bg-emerald-600"
  }
];

const SchengenReviewsSection = () => {
  return (
    <section id="reviews" className="py-14 sm:py-18 bg-gradient-to-b from-gray-50 via-white to-gray-50">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-[50px]">
        
        {/* Header with Google Rating Badge */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm mb-3">
            <FaGoogle className="text-red-500 text-sm" />
            <div className="flex text-amber-400 text-xs">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <span className="text-xs font-bold text-gray-800">4.9 / 5 Rating on Google</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3">
            What Our <span className="text-blue-600">Clients Say</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Real feedback from travellers who got their Schengen and European visas through JM Visa Services.
          </p>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {featuredReviews.map((rev, index) => (
            <motion.div
              key={rev.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header: Stars & Google icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400 text-sm">
                    {[...Array(rev.rating)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <FaGoogle className="text-gray-400 hover:text-red-500 transition-colors text-sm" />
                </div>

                {/* Quote Icon & Text */}
                <FaQuoteLeft className="text-blue-100 text-2xl mb-2" />
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed italic mb-6">
                  &ldquo;{rev.reviewText}&rdquo;
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className={`w-10 h-10 rounded-full ${rev.avatarBg} text-white font-bold flex items-center justify-center text-sm shadow`}>
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-gray-900 text-sm">{rev.name}</h4>
                    <FaCheckCircle className="text-green-500 text-xs" title="Verified Customer" />
                  </div>
                  <p className="text-xs text-blue-600 font-semibold">{rev.category}</p>
                  <p className="text-[11px] text-gray-400">{rev.timeAgo}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all on Google Link */}
        <div className="mt-10 text-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors bg-white px-5 py-2.5 rounded-full border border-gray-200 shadow-sm hover:shadow"
          >
            <FaGoogle className="text-red-500" />
            <span>Read 150+ Verified Reviews on Google</span>
            <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default SchengenReviewsSection;

