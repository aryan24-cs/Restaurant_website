"use client";

import React from "react";
import { motion } from "framer-motion";
import { TajMahalSketch } from "./TajMahalSketch";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 lg:px-16 pt-32 pb-16 bg-primary-cream dark:bg-primary-dark transition-colors duration-300 overflow-hidden">
      
      {/* Taj Mahal Sketch Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <TajMahalSketch
          className="w-[900px] h-auto lg:w-[1100px] xl:w-[1300px]"
          color="#1A3C34"
          opacity={0.04}
        />
      </div>
      <div className="dark:block hidden absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <TajMahalSketch
          className="w-[900px] h-auto lg:w-[1100px] xl:w-[1300px]"
          color="#D4A853"
          opacity={0.04}
        />
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full z-10 flex flex-col">
        
        {/* Top: Massive Typographic Header */}
        <div className="text-center mb-10 md:mb-16">
          <h1 className="font-serif text-[42px] sm:text-7xl lg:text-[105px] font-light tracking-tight leading-[1.05] text-primary-dark dark:text-primary-cream">
            SIMPLE{" "}
            <span className="inline-block align-middle w-12 h-12 sm:w-20 sm:h-20 mx-1.5 sm:mx-3 rounded-full overflow-hidden border border-gold-500 relative animate-float">
              <img
                src="https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=150&h=150&fit=crop"
                alt="Salad Crop"
                className="w-full h-full object-cover"
              />
            </span>{" "}
            AND <br />
            TASTY RECIPES
          </h1>
        </div>

        {/* Middle/Bottom: Grid matching the reference layout */}
        <div className="relative mt-8 sm:mt-12 w-full">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
            
            {/* Left Column (Col 1-4): Large Salad Plate + Yellow Crescent */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="relative w-60 h-60 sm:w-76 sm:h-76 select-none">
                {/* Crescent background shape (yellow/orange moon) */}
                <div className="absolute top-0 -left-6 w-44 sm:w-56 h-44 sm:h-56 rounded-full bg-[#EAA335] opacity-90 -z-10"></div>
                
                {/* Actual salad plate image */}
                <div className="w-full h-full rounded-full overflow-hidden border border-primary-cream dark:border-primary-dark shadow-[0_15px_40px_rgba(0,0,0,0.12)] bg-primary-cream">
                  <img
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop"
                    alt="Colorful salad plate"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Center Column (Col 5-9): Explore Dishes button & vertical/horizontal lines */}
            <div className="lg:col-span-5 flex flex-col items-start relative text-left">
              {/* Horizontal line running behind Explore button */}
              <div className="w-full h-[1px] bg-primary-dark/15 dark:bg-gold-500/15 mb-6 relative">
                {/* Explore Dishes circle sitting on the line */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 lg:left-12 lg:translate-x-0 z-20">
                  <a
                    href="/menu"
                    className="w-24 h-24 bg-primary-dark dark:bg-gold-500 text-primary-cream dark:text-primary-dark rounded-full flex flex-col items-center justify-center text-[11px] font-sans tracking-[0.2em] font-bold uppercase transition-transform hover:scale-105 duration-300 shadow-xl clickable"
                  >
                    Explore<br />Dishes
                  </a>
                </div>
              </div>

              {/* Index "01" and Description below the line */}
              <div className="pt-6 pl-0 lg:pl-12">
                <span className="font-serif text-xs font-semibold text-primary-dark dark:text-gold-500 block mb-4">
                  01
                </span>
                <p className="font-sans text-sm text-primary-dark/70 dark:text-text-muted leading-relaxed font-light max-w-sm">
                  Born in the shadow of the Taj Mahal, our pure vegetarian kitchen brings you Agra's legendary flavours — handcrafted paneer, fragrant biryanis, sizzling tandoori, and traditional sweets passed down through generations.
                </p>
              </div>
            </div>

            {/* Right Column (Col 10-12): Small Salad, Crescent, and reviews stack */}
            <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end gap-6 justify-between lg:justify-start w-full border-t lg:border-t-0 lg:border-l border-primary-dark/10 dark:border-gold-500/10 pt-6 lg:pt-0 lg:pl-8">
              
              {/* Reviews Stack */}
              <div className="flex flex-col items-start lg:items-end text-left lg:text-right gap-2">
                <div className="flex -space-x-3">
                  {[
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop",
                    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&h=80&fit=crop",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop"
                  ].map((avatar, idx) => (
                    <div key={idx} className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary-cream dark:border-primary-dark shadow-sm">
                      <img src={avatar} alt="Patron profile" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="font-sans text-xs leading-tight">
                  <span className="font-bold text-primary-dark dark:text-gold-500 block">25K well reviews</span>
                  <span className="text-primary-dark/40 dark:text-text-muted text-[10px] uppercase tracking-wider font-light">Five-Star Rating</span>
                </div>
              </div>

              {/* Side Salad Plate with green crescent */}
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 select-none flex-shrink-0 lg:mt-4">
                {/* Green crescent shape peeking out on its left */}
                <div className="absolute top-2 -left-4 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#1A3C34] opacity-90 -z-10"></div>
                <div className="w-full h-full rounded-full overflow-hidden border border-primary-cream dark:border-primary-dark shadow-[0_10px_25px_rgba(0,0,0,0.1)] bg-primary-cream">
                  <img
                    src="https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=200&h=200&fit=crop"
                    alt="Salad side"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
