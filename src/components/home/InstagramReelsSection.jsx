"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";

const REELS_DATA = [
  { id: "Dfw5G3XPq2p", url: "https://www.instagram.com/reel/Dfw5G3XPq2p/" },
  { id: "DfkBKTFvTvM", url: "https://www.instagram.com/reel/DfkBKTFvTvM/" },
  { id: "DfjDVjMP3oZ", url: "https://www.instagram.com/reel/DfjDVjMP3oZ/" },
  { id: "DfM1-JfPxII", url: "https://www.instagram.com/reel/DfM1-JfPxII/" },
  { id: "DfL3o3OPELA", url: "https://www.instagram.com/reel/DfL3o3OPELA/" },
  { id: "De4PpTkj1il", url: "https://www.instagram.com/reel/De4PpTkj1il/" },
  { id: "De1q4uJgZho", url: "https://www.instagram.com/reel/De1q4uJgZho/" },
  { id: "DeyDKhgE6yI", url: "https://www.instagram.com/reel/DeyDKhgE6yI/" },
  { id: "Dewt973tLob", url: "https://www.instagram.com/reel/Dewt973tLob/" },
  { id: "DdyoGpytXzm", url: "https://www.instagram.com/reel/DdyoGpytXzm/" },
];

const InstagramReelsSection = () => {
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Mouse drag-to-scroll state
  const [isDragging, setIsDragging] = useState(false);
  const isMouseDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftStartRef = useRef(0);
  const hasDraggedRef = useRef(false);

  // Lazy render the section when approaching viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: "300px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Update navigation button active states on scroll
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 40);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 40);
  };

  // Re-check scroll positions on mount/visible and window resize
  useEffect(() => {
    if (isVisible) {
      handleScroll();
    }
    const onResize = () => handleScroll();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isVisible]);

  // Mouse drag-to-scroll listeners
  const handleMouseDown = (e) => {
    if (e.button !== 0 || !scrollRef.current) return;
    isMouseDownRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeftStartRef.current = scrollRef.current.scrollLeft;
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isMouseDownRef.current || !scrollRef.current) return;
      const x = e.pageX - scrollRef.current.offsetLeft;
      const walk = (x - startXRef.current) * 1.15;

      if (!hasDraggedRef.current && Math.abs(x - startXRef.current) > 5) {
        hasDraggedRef.current = true;
        setIsDragging(true);
      }

      if (hasDraggedRef.current) {
        e.preventDefault();
        scrollRef.current.scrollLeft = scrollLeftStartRef.current - walk;
      }
    };

    const handleMouseUp = () => {
      if (!isMouseDownRef.current) return;
      isMouseDownRef.current = false;
      setIsDragging(false);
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

  // Scroll by card width + gap smoothly
  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const firstCard = container.querySelector(".reel-card");
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 270;
    const gap = 20;
    const count = typeof window !== "undefined" && window.innerWidth < 640 ? 1 : 2;
    const scrollAmount = (cardWidth + gap) * count;

    const maxScroll = container.scrollWidth - container.clientWidth;
    let targetScroll =
      direction === "left"
        ? container.scrollLeft - scrollAmount
        : container.scrollLeft + scrollAmount;

    // Clamp to exact start and end boundaries
    if (targetScroll <= 40) {
      targetScroll = 0;
      setCanScrollLeft(false);
    } else {
      setCanScrollLeft(true);
    }

    if (targetScroll >= maxScroll - 40) {
      targetScroll = maxScroll;
      setCanScrollRight(false);
    } else {
      setCanScrollRight(true);
    }

    container.scrollTo({
      left: targetScroll,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-14 sm:py-16 bg-white border-t border-gray-100"
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3.5">
            {/* Circular Logo Avatar */}
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-gray-200/80 bg-white shadow-sm flex items-center justify-center p-1.5 flex-shrink-0">
              <Image
                src="/logo/jm-visa-logo.png"
                alt="JM Visa Services"
                width={40}
                height={40}
                className="w-full h-full object-contain"
              />
            </div>
            {/* Title & Post Count */}
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 tracking-tight leading-snug">
                Our Latest Posts and Stories on{" "}
                <span className="text-blue-600">Instagram</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-medium mt-0.5">
                {REELS_DATA.length} reels &bull; @jmvisaservices
              </p>
            </div>
          </div>

          {/* Follow Us Button in website colors */}
          <Link
            href="https://www.instagram.com/jmvisaservices"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 px-5 sm:px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold text-xs sm:text-sm transition-all shadow-sm hover:shadow-md"
          >
            Follow us
          </Link>
        </div>

        {/* Carousel Container with Floating Side Arrows */}
        <div className="relative">
          {/* Floating Left Arrow */}
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label="Previous reels"
            className={`absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-xl border border-gray-100 flex items-center justify-center text-gray-800 transition-all duration-300 ${
              canScrollLeft
                ? "opacity-100 scale-100 hover:text-blue-600 hover:scale-110 cursor-pointer active:scale-95"
                : "opacity-0 scale-75 pointer-events-none invisible"
            }`}
          >
            <FaAngleLeft className="text-base sm:text-lg" />
          </button>

          {/* Floating Right Arrow */}
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label="Next reels"
            className={`absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-xl border border-gray-100 flex items-center justify-center text-gray-800 transition-all duration-300 ${
              canScrollRight
                ? "opacity-100 scale-100 hover:text-blue-600 hover:scale-110 cursor-pointer active:scale-95"
                : "opacity-0 scale-75 pointer-events-none invisible"
            }`}
          >
            <FaAngleRight className="text-base sm:text-lg" />
          </button>

          {/* Carousel Track */}
          {!isVisible ? (
            <div className="h-[500px] w-full rounded-3xl bg-gray-100 animate-pulse" />
          ) : (
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              onMouseDown={handleMouseDown}
              className={`flex gap-4 sm:gap-5 overflow-x-auto py-6 px-3 sm:px-4 hide-scrollbar select-none ${
                isDragging
                  ? "cursor-grabbing scroll-auto"
                  : "cursor-grab scroll-smooth snap-x snap-mandatory"
              }`}
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                scrollSnapType: isDragging ? "none" : "x mandatory",
              }}
            >
              {REELS_DATA.map((reel) => (
                <div
                  key={reel.id}
                  className="reel-card snap-start flex-shrink-0 w-[245px] sm:w-[260px] lg:w-[270px] h-[465px] sm:h-[485px] lg:h-[500px] rounded-3xl overflow-hidden bg-black border-2 border-black hover:border-blue-500 shadow-md hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-1.5 transition-all duration-300 ease-out cursor-pointer relative group flex flex-col [transform:translateZ(0)] [backface-visibility:hidden] will-change-transform"
                >
                  {/* Full-bleed video frame with overflow-hidden */}
                  <div className="relative w-full h-full overflow-hidden bg-black rounded-3xl [transform:translateZ(0)]">
                    {/* Uniform zoom (scale 1.22) and wide viewport completely crop side pillarboxes without stretching or squeezing */}
                    <iframe
                      src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                      style={{
                        position: "absolute",
                        top: "-72px",
                        left: "-18%",
                        width: "136%",
                        height: "calc(100% + 240px)",
                        transform: "scale(1.22)",
                        transformOrigin: "center 30%",
                        border: "none",
                        outline: "none",
                      }}
                      className="bg-black rounded-3xl pointer-events-none"
                      frameBorder="0"
                      scrolling="no"
                      allowTransparency="true"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      loading="lazy"
                      title={`JM Visa Instagram Reel ${reel.id}`}
                    />

                    {/* Full-card link overlay - clicking anywhere opens the reel on Instagram */}
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`absolute inset-0 z-30 ${
                        isDragging ? "cursor-grabbing" : "cursor-pointer"
                      }`}
                      aria-label="Open JM Visa Reel on Instagram"
                      onClick={(e) => {
                        if (hasDraggedRef.current) {
                          e.preventDefault();
                          e.stopPropagation();
                        }
                      }}
                      onDragStart={(e) => e.preventDefault()}
                    />

                    {/* Clean Footer Overlay: Sits directly over the full-bleed video */}
                    <div className="absolute inset-x-0 bottom-0 z-20 pointer-events-none bg-gradient-to-t from-black via-black/80 to-transparent pt-16 pb-4 px-4 flex items-center justify-between">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {/* Circular Avatar */}
                        <div className="w-7 h-7 rounded-full bg-white p-0.5 flex-shrink-0 shadow-md">
                          <Image
                            src="/logo/jm-visa-logo.png"
                            alt="JM Visa"
                            width={24}
                            height={24}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        {/* Account Name */}
                        <p className="text-xs sm:text-sm font-semibold text-white truncate leading-tight drop-shadow-md">
                          JM Visa Services
                        </p>
                      </div>

                      {/* Outline Instagram Icon on right */}
                      <div className="text-white/90 group-hover:text-white group-hover:scale-110 transition-transform p-1 drop-shadow-md flex-shrink-0">
                        <FaInstagram className="text-xl" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default InstagramReelsSection;