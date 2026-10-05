"use client";

import React from "react";
import Image from "next/image";
import { CLIENT_LOGOS } from "@/data/site-data";

export default function ClientMarquee() {
  // Duplicate logos for smooth infinite loop
  const logos = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="py-16 border-y border-slate-200/80 dark:border-white/[0.08] bg-slate-100/70 dark:bg-[#090910] relative overflow-hidden transition-colors duration-300">
      {/* Background radial accent */}
      <div className="absolute inset-0 bg-hero-glow opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center relative z-10">
        <p className="text-xs sm:text-sm uppercase font-bold tracking-widest text-slate-700 dark:text-slate-300">
          Trusted by High-Growth Companies & Enterprises Across India & Globally
        </p>
      </div>

      {/* Infinite Marquee Container */}
      <div className="relative w-full overflow-hidden">
        {/* Left and Right Fade Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-48 z-10 bg-gradient-to-r from-slate-100 dark:from-[#090910] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-48 z-10 bg-gradient-to-l from-slate-100 dark:from-[#090910] to-transparent pointer-events-none" />

        <div className="flex w-max animate-marquee space-x-6 sm:space-x-8 items-center py-4">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center h-24 w-48 sm:h-28 sm:w-56 p-3 rounded-2xl bg-white hover:bg-white border border-slate-200 dark:border-white/20 hover:border-brand-pink/60 transition-all duration-300 group shadow-md hover:shadow-brand-pink/25 hover:scale-105 flex-shrink-0 cursor-pointer overflow-hidden"
            >
              <div className="relative h-16 sm:h-20 w-40 sm:w-48 transition-all duration-300 group-hover:scale-110 flex items-center justify-center">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  className="object-contain scale-125 sm:scale-135 transition-transform duration-300 group-hover:scale-140"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
