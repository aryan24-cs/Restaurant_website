"use client";

import React from "react";

export const OfferMarquee: React.FC = () => {
  return (
    <div className="w-full bg-forest-green text-[#F5F3EF] py-2 border-b border-gold-500/20 overflow-hidden relative select-none z-50 text-xs">
      <div className="flex whitespace-nowrap gap-16 w-max animate-marquee">
        {Array(4).fill([
          "🎉 Use code FIRST50 for 50% off on your first order! 🎉",
          "✦ Free delivery on all orders above ₹499 ✦",
          "🎉 Book private chef sessions at our tables today! 🎉",
          "✦ Fresh, organic micro-seasonal ingredients sourced daily ✦"
        ]).flat().map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 font-sans text-[10px] tracking-[0.2em] uppercase text-gold-500 font-semibold">
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
