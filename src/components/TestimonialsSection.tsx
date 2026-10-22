"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  Star, 
  Quote, 
  Sparkles, 
  CheckCircle2, 
  MapPin, 
  ChevronLeft, 
  ChevronRight 
} from "lucide-react";
import { TESTIMONIALS, TestimonialItem } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";

const allFeedback: TestimonialItem[] = [
  ...TESTIMONIALS,
  {
    id: "5",
    name: "Suresh Patil",
    role: "President",
    company: "Maharashtra Gramin Bachat Mahasangh",
    rating: 5,
    content: "Bachat Gat Online solved our biggest accounting headache. The SMS alerts and audit-ready passbook generators brought complete transparency to over 120 self-help groups in our network.",
    location: "Ahmednagar, Maharashtra",
    service: "Community Finance SaaS"
  },
  {
    id: "6",
    name: "Rohan Kulkarni",
    role: "Co-Founder & CTO",
    company: "EasyVendor Global Solutions",
    rating: 5,
    content: "Their Next.js multi-vendor marketplace architecture easily handled our high-volume RFQ bidding cycles without a glitch. The code quality, modularity, and database indexes are top-notch.",
    location: "Pune, India",
    service: "B2B E-Commerce Platform"
  }
];

const AUTO_SLIDE_INTERVAL = 3500; // 3.5 seconds

export default function TestimonialsSection() {
  const { testimonials: liveTestimonials } = useSiteContent();
  const feedbackList = liveTestimonials && liveTestimonials.length > 0 ? liveTestimonials : allFeedback;

  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [mounted, setMounted] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalItems = feedbackList.length;

  useEffect(() => {
    setMounted(true);
    const updateItemsPerPage = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % totalItems);
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  // Auto-play sliding
  useEffect(() => {
    if (isPaused || !mounted) return;
    const interval = setInterval(() => {
      handleNext();
    }, AUTO_SLIDE_INTERVAL);
    return () => clearInterval(interval);
  }, [isPaused, mounted]);

  // Generate visible cards wrapping cyclically
  const visibleCards: TestimonialItem[] = [];
  if (totalItems > 0) {
    for (let i = 0; i < Math.min(itemsPerPage, totalItems); i++) {
      const itemIndex = (startIndex + i) % totalItems;
      if (feedbackList[itemIndex]) {
        visibleCards.push(feedbackList[itemIndex]);
      }
    }
  }

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <section 
      id="testimonials" 
      className="py-24 bg-slate-100/70 dark:bg-[#07070b] relative overflow-hidden transition-colors duration-300 border-t border-slate-200/80 dark:border-transparent"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Decor */}
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-brand-pink/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
              <span className="text-xs uppercase font-bold tracking-wider text-slate-800 dark:text-slate-200">
                Verified Social Proof
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Trusted by 50+ Founders, <br className="hidden sm:inline" />
              <span className="gradient-text">Enterprises & Innovators</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Read direct testimonials from organizations we’ve helped scale with custom engineering and high-ROI digital engines.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center space-x-3 mt-6 md:mt-0">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full glass-panel hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/10 transition-all cursor-pointer shadow-sm"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full glass-panel hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/10 transition-all cursor-pointer shadow-sm"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3-Cards Automatic Sliding Carousel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleCards.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="glass-panel glass-panel-hover rounded-2xl p-7 flex flex-col justify-between border border-slate-200/90 dark:border-white/[0.08] relative group shadow-sm hover:shadow-xl transition-all duration-300 animate-in fade-in duration-300"
            >
              <div>
                {/* Rating & Service Tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(item.rating)].map((_, rIdx) => (
                      <Star key={rIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-pink/15 text-brand-pink border border-brand-pink/20">
                    {item.service}
                  </span>
                </div>

                {/* Testimonial Quote */}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6 italic font-normal">
                  "{item.content}"
                </p>
              </div>

              {/* Author NAP & Verification */}
              <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
                    <span>{item.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.role}, {item.company}
                  </p>
                </div>

                <div className="flex items-center text-[11px] text-slate-400 dark:text-slate-500">
                  <MapPin className="w-3 h-3 mr-1 text-brand-pink flex-shrink-0" />
                  <span>{item.location.split(",")[0]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center space-x-2 mt-8">
          {allFeedback.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => setStartIndex(dotIdx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                startIndex === dotIdx
                  ? "w-8 bg-brand-pink"
                  : "w-2 bg-slate-300 dark:bg-white/20 hover:bg-slate-400 dark:hover:bg-white/40"
              }`}
              aria-label={`Go to slide ${dotIdx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
