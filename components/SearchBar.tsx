"use client";

import React from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <div className="relative w-full max-w-md mx-auto mb-8">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for delicious dishes..."
        suppressHydrationWarning
        className="w-full bg-primary-cream/50 dark:bg-surface-dark border border-forest-green/10 dark:border-gold-500/10 focus:border-forest-green focus:dark:border-gold-500 focus:outline-none py-3 pl-10 pr-4 text-xs font-light text-forest-green dark:text-primary-cream placeholder-forest-green/45 dark:placeholder-text-muted rounded-sm transition-all shadow-inner"
      />
      <div className="absolute top-1/2 left-3.5 -translate-y-1/2 text-forest-green/40 dark:text-gold-500/40">
        <Search size={14} />
      </div>
    </div>
  );
};
