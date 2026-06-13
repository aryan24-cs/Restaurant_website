"use client";

import React from "react";
import { MenuItem as MenuItemType } from "@/data/menu";
import { Star } from "lucide-react";

interface MenuItemProps {
  item: MenuItemType;
  onAddClick: (item: MenuItemType) => void;
}

export const MenuItem: React.FC<MenuItemProps> = ({ item, onAddClick }) => {
  const isCustomizable = item.variants.length > 0 || item.addons.length > 0;

  return (
    <div className="bg-[#FDFCFB] border border-primary-dark/5 p-4 sm:p-5 rounded-sm flex flex-col sm:flex-row gap-5 hover:shadow-xl hover:border-gold-500/20 transition-all duration-300 group">
      
      {/* Left Column: Card Image & Overlays */}
      <div className="relative w-full sm:w-32 sm:h-32 md:w-40 md:h-40 aspect-square rounded-sm overflow-hidden select-none bg-primary-cream/30 flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover scale-102 group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Veg / Non-Veg Indicator Dot */}
        <div className="absolute top-2.5 left-2.5 bg-primary-cream/90 p-1.5 shadow-sm border border-primary-dark/5 rounded-sm flex items-center justify-center">
          <div className={`w-2 h-2 rounded-full ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
        </div>

        {/* Rating Badge */}
        <div className="absolute bottom-2.5 left-2.5 bg-primary-cream/95 px-1.5 py-0.5 border border-primary-dark/5 text-[10px] font-sans font-bold text-primary-dark flex items-center gap-1 rounded-sm shadow-sm">
          <Star size={10} fill="currentColor" className="text-gold-500" /> {item.rating.toFixed(1)}
          <span className="text-primary-dark/40">({item.reviewCount})</span>
        </div>

        {/* Bestseller Badge */}
        {item.isBestseller && (
          <div className="absolute top-2.5 right-2.5 bg-gold-500 text-primary-dark text-[9px] font-sans font-bold tracking-widest px-1.5 py-0.5 uppercase rounded-sm shadow-sm select-none">
            Bestseller
          </div>
        )}
      </div>

      {/* Right Column: Dish Details */}
      <div className="flex-grow flex flex-col justify-between text-left">
        <div>
          {/* Title and Price */}
          <div className="flex justify-between items-start gap-4 mb-2">
            <h3 className="font-serif text-base sm:text-md text-primary-dark font-semibold group-hover:text-gold-500 transition-colors duration-300">
              {item.name}
            </h3>
            <span className="font-serif text-base text-primary-dark font-bold flex-shrink-0">
              ₹{item.basePrice.toLocaleString("en-IN")}
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {item.tags.map((tag) => (
              <span key={tag} className="font-sans text-[10px] tracking-wider text-primary-dark/50 bg-primary-dark/5 px-2 py-0.5 border border-primary-dark/5 uppercase rounded-full">
                {tag}
              </span>
            ))}
            {item.isSpicy && (
              <span className="font-sans text-[10px] tracking-wider text-red-500 bg-red-500/5 px-2 py-0.5 border border-red-500/10 uppercase rounded-full flex items-center gap-0.5">
                Spicy 🌶
              </span>
            )}
          </div>

          {/* Description */}
          <p className="font-sans text-xs text-primary-dark/60 leading-relaxed font-light line-clamp-2 mb-4">
            {item.description}
          </p>
        </div>

        {/* Bottom controls */}
        <div className="flex items-center justify-between border-t border-primary-dark/5 pt-3 mt-auto gap-4">
          <div>
            {isCustomizable && (
              <span className="font-sans text-[10px] tracking-widest text-gold-600 uppercase font-medium">
                * Customizable
              </span>
            )}
          </div>

          <button
            onClick={() => onAddClick(item)}
            suppressHydrationWarning
            className="border border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-primary-cream px-5 py-2 text-[11px] font-sans tracking-[0.2em] font-bold uppercase rounded-sm transition-all duration-300 shadow-xs hover:shadow-sm clickable"
          >
            Add
          </button>
        </div>
      </div>

    </div>
  );
};
