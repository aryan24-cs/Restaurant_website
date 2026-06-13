"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

export const ExploreRealTaste: React.FC = () => {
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

  const showcaseItems = [
    {
      label: "Hearty breakfast",
      desc: "Fresh, healthy morning plates loaded with eggs, vegetables, and homemade grain toasts.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=450&h=300&fit=crop"
    },
    {
      label: "Artisanal Sweets",
      desc: "Traditional Agra sweets — creamy petha, gulab jamun, and saffron-infused rabri made fresh daily.",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=450&h=300&fit=crop",
      isCenter: true
    },
    {
      label: "For vegetarian",
      desc: "Organically grown seasonal vegetable plates, cottage cheese skewers, and plant-based combos.",
      image: "https://images.unsplash.com/photo-1621510456681-23a23cfb5f57?w=450&h=300&fit=crop"
    }
  ];

  return (
    <section
      id="explore-taste"
      ref={ref}
      className="scroll-reveal py-20 lg:py-32 px-6 lg:px-16 bg-[#F9F7F4] dark:bg-[#111111] transition-colors duration-300 border-t border-forest-green/5"
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 text-left">
          <div className="lg:col-span-6">
            <div className="font-mono text-xs text-forest-green/40 dark:text-gold-500/40 mb-4 tracking-wider">
              04 / Patisserie
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-forest-green dark:text-primary-cream font-light uppercase">
              Explore Real Taste
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="font-sans text-base text-forest-green/60 dark:text-text-muted leading-relaxed font-light">
              We offer a variety of homemade pure vegetarian specialties — from Agra’s legendary petha and sweet confections to hand-ground spice masalas perfected over generations.
            </p>
          </div>
        </div>

        {/* Three Columns Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center text-center">
          
          {/* Column 1 (Left): Hearty Breakfast Circle Plate */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border border-primary-dark/10 dark:border-gold-500/10 shadow-[0_10px_30px_rgba(0,0,0,0.08)] bg-primary-cream mb-6 select-none relative transition-transform duration-500 group-hover:scale-103">
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop"
                alt="Hearty Breakfast Platter"
                className="w-full h-full object-cover"
              />
            </div>
            
            <a
              href="/menu"
              className="font-serif text-base text-primary-dark dark:text-gold-500 hover:text-gold-600 dark:hover:text-gold-400 font-medium transition-colors border-b border-primary-dark/15 dark:border-gold-500/15 pb-0.5 mb-2 inline-flex items-center gap-1.5 clickable"
            >
              Hearty breakfast ↗
            </a>
            
            <p className="font-sans text-xs text-primary-dark/65 dark:text-text-muted leading-relaxed font-light max-w-xs">
              Which includes dishes like aloo puri, chole bhature, and paneer-loaded parathas.
            </p>
          </div>

          {/* Column 2 (Center): Green Crescent Plate + View Next Overlay */}
          <div className="flex flex-col items-center text-center group relative mt-8 md:mt-0">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 select-none">
              
              {/* Green crescent behind */}
              <div className="absolute top-2 -left-4 w-44 sm:w-52 h-44 sm:h-52 rounded-full bg-[#1A3C34] opacity-90 -z-10 animate-float"></div>

              {/* Main Plate */}
              <div className="w-full h-full rounded-full overflow-hidden border border-primary-dark/10 dark:border-gold-500/10 shadow-[0_15px_35px_rgba(0,0,0,0.12)] bg-primary-cream relative group-hover:scale-103 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=400&fit=crop"
                  alt="Artisanal Sweets"
                  className="w-full h-full object-cover"
                />
                {/* Overlay circular black button */}
                <div className="absolute inset-0 bg-primary-dark/30 backdrop-blur-xs flex items-center justify-center">
                  <a
                    href="/menu"
                    className="w-20 h-20 bg-primary-dark dark:bg-gold-500 text-primary-cream dark:text-primary-dark font-sans text-[11px] font-bold tracking-[0.2em] uppercase rounded-full flex items-center justify-center text-center shadow-lg transition-transform hover:scale-110 duration-300 clickable"
                  >
                    View<br />Next
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Column 3 (Right): For Vegetarian Circle Plate */}
          <div className="flex flex-col items-center text-center group mt-8 md:mt-0">
            <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border border-primary-dark/10 dark:border-gold-500/10 shadow-[0_10px_30px_rgba(0,0,0,0.08)] bg-primary-cream mb-6 select-none relative transition-transform duration-500 group-hover:scale-103">
              <img
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop"
                alt="Vegetarian Combo Platter"
                className="w-full h-full object-cover"
              />
            </div>

            <a
              href="/menu"
              className="font-serif text-base text-primary-dark dark:text-gold-500 hover:text-gold-600 dark:hover:text-gold-400 font-medium transition-colors border-b border-primary-dark/15 dark:border-gold-500/15 pb-0.5 mb-2 inline-flex items-center gap-1.5 clickable"
            >
              For vegetarian ↗
            </a>

            <p className="font-sans text-xs text-primary-dark/65 dark:text-text-muted leading-relaxed font-light max-w-xs">
              Pure vegetarian platters with seasonal vegetables, cottage cheese, and plant-based combos.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
