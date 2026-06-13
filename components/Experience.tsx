"use client";

import React, { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

export const Experience: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1 }
    );

    const el = ref.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="scroll-reveal py-20 lg:py-28 px-6 lg:px-16 bg-primary-cream dark:bg-primary-dark transition-colors duration-300 border-t border-primary-dark/5 dark:border-gold-500/10"
    >
      <div className="max-w-7xl mx-auto flex flex-col text-left">
        
        {/* Title Section */}
        <div className="mb-8 relative">
          <h2 className="font-serif text-[34px] sm:text-5xl lg:text-[70px] tracking-tight leading-[1.1] text-primary-dark dark:text-primary-cream font-light uppercase">
            EXPERIENCE OF <br />
            REAL RECIPES <br />
            TASTE{" "}
            <span className="inline-block align-middle w-8 h-8 sm:w-14 sm:h-14 mx-1 rounded-full overflow-hidden border border-gold-500 relative animate-float">
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&h=100&fit=crop"
                alt="Mini taste"
                className="w-full h-full object-cover"
              />
            </span>
          </h2>
        </div>

        {/* Horizontal Divider Line */}
        <div className="w-full h-[1px] bg-primary-dark/10 dark:bg-gold-500/10 mb-8"></div>

        {/* Content details and large image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Small circular thumbnail & description details inline */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row items-center sm:items-end gap-6">
            <div className="flex gap-4 items-start">
              {/* Small circular salad thumbnail */}
              <div className="w-14 h-14 rounded-full overflow-hidden border border-gold-500/30 flex-shrink-0 bg-primary-cream select-none">
                <img
                  src="https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=120&h=120&fit=crop"
                  alt="Mini burrata"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-sans text-sm text-primary-dark/70 dark:text-text-muted leading-relaxed font-light">
                Our menu celebrates Agra’s rich culinary legacy — from creamy paneer butter masala and smoky tandoori soya chaap to hand-rolled breads fresh from our clay oven, every dish tells a story of tradition.
              </p>
            </div>

            <a
              href="/menu"
              className="flex-shrink-0 text-xs tracking-[0.25em] text-primary-dark dark:text-gold-500 uppercase font-bold border-b border-primary-dark/20 dark:border-gold-500/20 pb-0.5 hover:border-gold-500 transition-colors clickable whitespace-nowrap"
            >
              View All
            </a>
          </div>

          {/* Right Side: Huge circular seafood dish with tan semicircle */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end relative select-none">
            
            {/* Tan circular moon shape peeking out at bottom left/right */}
            <div className="absolute -bottom-6 right-12 w-[280px] sm:w-[380px] h-[280px] sm:h-[380px] rounded-full bg-[#E5D2BA] dark:bg-[#D4A853]/10 opacity-80 -z-10"></div>

            {/* Main Prawns dish plate */}
            <div className="w-64 sm:w-96 h-64 sm:h-96 rounded-full overflow-hidden border-2 border-primary-cream dark:border-primary-dark shadow-[0_15px_45px_rgba(0,0,0,0.15)] bg-primary-cream">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=600&fit=crop"
                alt="Seafood Prawn Platter"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
