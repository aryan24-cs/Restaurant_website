"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { menuData, MenuItem as MenuItemType } from "@/data/menu";
import { MenuItem } from "./MenuItem";
import { SearchBar } from "./SearchBar";

interface MenuSectionProps {
  onAddClick: (item: MenuItemType) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddClick }) => {
  const [activeCategory, setActiveCategory] = useState("chinese");
  const [searchQuery, setSearchQuery] = useState("");
  const sectionRef = useRef<HTMLDivElement>(null);

  // Listen for hash changes to deep link category selections
  useEffect(() => {
    const handleHashCheck = () => {
      const hash = window.location.hash;
      if (hash && hash.startsWith("#menu-")) {
        const catId = hash.replace("#menu-", "");
        const validCategoryIds = menuData.map((c) => c.id);
        if (validCategoryIds.includes(catId)) {
          setActiveCategory(catId);
          setSearchQuery(""); // Clear search on tab switch
          
          // Scroll to the menu section
          const menuSection = document.getElementById("menu");
          if (menuSection) {
            menuSection.scrollIntoView({ behavior: "smooth" });
          }
        }
      }
    };

    window.addEventListener("hashchange", handleHashCheck);
    // Initial mount check
    handleHashCheck();

    return () => window.removeEventListener("hashchange", handleHashCheck);
  }, []);

  // Scroll reveal trigger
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

    const el = sectionRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [activeCategory]); // Re-observe on category switches

  // Compute category items counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    menuData.forEach((cat) => {
      counts[cat.id] = cat.items.length;
    });
    return counts;
  }, []);

  // Filter items based on active category and search query
  const filteredItems = useMemo(() => {
    const cat = menuData.find((c) => c.id === activeCategory);
    if (!cat) return [];

    if (!searchQuery.trim()) return cat.items;

    const query = searchQuery.toLowerCase().trim();
    return cat.items.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tags.some((t) => t.toLowerCase().includes(query))
    );
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="scroll-reveal py-20 lg:py-32 px-6 lg:px-16 bg-primary-cream dark:bg-primary-dark transition-colors duration-300 border-t border-forest-green/5"
    >
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Section Index */}
        <div className="font-mono text-xs text-forest-green/40 dark:text-gold-500/40 mb-4 tracking-wider">
          05 / Gastronomy
        </div>
        
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-forest-green dark:text-primary-cream font-light uppercase mb-12">
          Our Complete Menu
        </h2>

        {/* Real-time search filter */}
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {/* Category sticky tabs */}
        <div className="sticky top-[68px] lg:top-[80px] z-30 bg-primary-cream/95 dark:bg-primary-dark/95 backdrop-blur-md py-4 border-b border-forest-green/10 dark:border-gold-500/10 mb-12 overflow-x-auto flex items-center justify-start lg:justify-center gap-6 lg:gap-8 scrollbar-none">
          {menuData.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setSearchQuery(""); // Clear search on tab switch
              }}
              suppressHydrationWarning
              className={`font-sans text-[10px] lg:text-[11px] tracking-[0.25em] uppercase pb-2 transition-all duration-300 whitespace-nowrap relative flex-shrink-0 clickable ${
                activeCategory === cat.id
                  ? "text-forest-green dark:text-gold-500 font-bold border-b-2 border-forest-green dark:border-gold-500"
                  : "text-forest-green/50 dark:text-text-muted hover:text-forest-green dark:hover:text-gold-400 font-light"
              }`}
            >
              {cat.name} ({categoryCounts[cat.id] || 0})
            </button>
          ))}
        </div>

        {/* Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <span className="font-serif text-3xl text-gold-500/30 mb-4">🍽️</span>
            <h4 className="font-serif text-lg text-forest-green dark:text-primary-cream mb-1">
              No Dishes Found
            </h4>
            <p className="font-sans text-xs text-forest-green/50 dark:text-text-muted">
              We couldn't find any dishes matching "{searchQuery}". Try searching for something else.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredItems.map((item) => (
              <MenuItem key={item.id} item={item} onAddClick={onAddClick} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
