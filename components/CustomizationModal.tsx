"use client";

import React, { useState, useEffect, useMemo } from "react";
import { MenuItem as MenuItemType } from "@/data/menu";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CustomizationModalProps {
  item: MenuItemType | null;
  onClose: () => void;
  onAdd: (
    dish: MenuItemType,
    variant: any,
    addons: any[],
    spiceLevel: string | null,
    instructions: string,
    qty: number
  ) => void;
}

export const CustomizationModal: React.FC<CustomizationModalProps> = ({
  item,
  onClose,
  onAdd
}) => {
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const [selectedAddons, setSelectedAddons] = useState<any[]>([]);
  const [spiceLevel, setSpiceLevel] = useState<string>("Medium");
  const [instructions, setInstructions] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);

  // Character limit for instructions
  const CHAR_LIMIT = 150;

  // Initialize options when item changes
  useEffect(() => {
    if (item) {
      if (item.variants && item.variants.length > 0) {
        setSelectedVariant(item.variants[0]);
      } else {
        setSelectedVariant(null);
      }
      setSelectedAddons([]);
      setSpiceLevel(item.isSpicy ? "Medium" : "Mild");
      setInstructions("");
      setQuantity(1);
    }
  }, [item]);

  // Calculations
  const unitPrice = useMemo(() => {
    if (!item) return 0;
    const base = item.basePrice;
    const variantCost = selectedVariant ? selectedVariant.price : 0;
    const addonsCost = selectedAddons.reduce((acc, a) => acc + a.price, 0);
    return base + variantCost + addonsCost;
  }, [item, selectedVariant, selectedAddons]);

  const totalPrice = useMemo(() => {
    return unitPrice * quantity;
  }, [unitPrice, quantity]);

  if (!item) return null;

  const handleToggleAddon = (addon: any) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const handleSubmit = () => {
    onAdd(
      item,
      selectedVariant,
      selectedAddons,
      item.isSpicy ? spiceLevel : null,
      instructions,
      quantity
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        
        {/* Backdrop blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-primary-dark/35 backdrop-blur-md"
        ></motion.div>

        {/* Modal Panel */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="bg-primary-cream dark:bg-surface-dark border border-forest-green/10 dark:border-gold-500/20 w-full max-w-lg max-h-[85vh] overflow-y-auto z-10 shadow-[0_25px_50px_rgba(0,0,0,0.5)] rounded-sm flex flex-col justify-between"
        >
          {/* Header Image */}
          <div className="relative h-48 sm:h-60 overflow-hidden flex-shrink-0 bg-primary-dark select-none">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-primary-cream/80 dark:bg-primary-dark/60 backdrop-blur-md text-forest-green dark:text-primary-cream hover:text-gold-500 p-2 border border-forest-green/10 dark:border-gold-500/10 rounded-full transition-colors clickable"
              aria-label="Close customization modal"
            >
              <X size={16} />
            </button>
          </div>

          {/* Body content */}
          <div className="p-6 text-left flex-grow overflow-y-auto">
            <div className="flex justify-between items-start gap-4 mb-2">
              <h3 className="font-serif text-2xl text-forest-green dark:text-primary-cream font-semibold leading-tight">
                {item.name}
              </h3>
              <span className="font-serif text-xl text-forest-green dark:text-gold-500 font-bold">
                ₹{item.basePrice.toLocaleString("en-IN")}
              </span>
            </div>

            <p className="font-sans text-xs text-forest-green/60 dark:text-text-muted leading-relaxed mb-6 border-b border-forest-green/10 dark:border-gold-500/10 pb-4">
              {item.description}
            </p>

            {/* Variants Radio Grid */}
            {item.variants && item.variants.length > 0 && (
              <div className="mb-6">
                <h4 className="font-sans text-xs font-bold tracking-widest text-forest-green dark:text-gold-500 uppercase mb-3">
                  Portion Sizes (Pick One)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {item.variants.map((v) => (
                    <label
                      key={v.id}
                      className={`flex items-center justify-between p-3 border rounded-sm transition-all cursor-pointer ${
                        selectedVariant?.id === v.id
                          ? "border-forest-green dark:border-gold-500 bg-forest-green/5 dark:bg-gold-500/5 font-semibold"
                          : "border-forest-green/10 dark:border-gold-500/10 hover:border-forest-green/30 dark:hover:border-gold-500/30"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="dish-size"
                          checked={selectedVariant?.id === v.id}
                          onChange={() => setSelectedVariant(v)}
                          className="accent-forest-green dark:accent-gold-500 w-4 h-4 cursor-pointer"
                        />
                        <span className="font-sans text-xs text-forest-green dark:text-primary-cream">{v.name}</span>
                      </div>
                      <span className="font-sans text-xs text-forest-green/80 dark:text-gold-500">
                        {v.price > 0 ? `+₹${v.price}` : "Standard"}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Addons Grid */}
            {item.addons && item.addons.length > 0 && (
              <div className="mb-6">
                <h4 className="font-sans text-xs font-bold tracking-widest text-forest-green dark:text-gold-500 uppercase mb-3">
                  Custom Enhancements (Optional)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {item.addons.map((addon) => {
                    const isChecked = selectedAddons.some((a) => a.id === addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-center justify-between p-3 border rounded-sm transition-all cursor-pointer ${
                          isChecked
                            ? "border-forest-green dark:border-gold-500 bg-forest-green/5 dark:bg-gold-500/5 font-semibold"
                            : "border-forest-green/10 dark:border-gold-500/10 hover:border-forest-green/30 dark:hover:border-gold-500/30"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleAddon(addon)}
                            className="accent-forest-green dark:accent-gold-500 w-4 h-4 cursor-pointer"
                          />
                          <span className="font-sans text-xs text-forest-green dark:text-primary-cream">{addon.name}</span>
                        </div>
                        <span className="font-sans text-xs text-forest-green/80 dark:text-gold-500">
                          +₹{addon.price}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Spice Levels */}
            {item.isSpicy && (
              <div className="mb-6">
                <h4 className="font-sans text-xs font-bold tracking-widest text-forest-green dark:text-gold-500 uppercase mb-3">
                  Select Spice Level
                </h4>
                <div className="grid grid-cols-4 gap-2">
                  {["Mild", "Medium", "Hot", "Extra Hot"].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setSpiceLevel(lvl)}
                      className={`py-2 text-[10px] font-sans tracking-widest uppercase font-semibold border rounded-sm transition-all duration-200 clickable ${
                        spiceLevel === lvl
                          ? "bg-forest-green dark:bg-gold-500 text-primary-cream dark:text-primary-dark border-forest-green dark:border-gold-500"
                          : "border-forest-green/10 dark:border-gold-500/10 hover:border-forest-green/30 text-forest-green/60 dark:text-text-muted"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="font-sans text-xs font-bold tracking-widest text-forest-green dark:text-gold-500 uppercase">
                  Kitchen Notes / Instructions
                </label>
                <span className={`font-sans text-[10px] ${instructions.length > CHAR_LIMIT ? "text-red-500 font-bold" : "text-forest-green/40 dark:text-text-muted"}`}>
                  {instructions.length} / {CHAR_LIMIT}
                </span>
              </div>
              <textarea
                rows={2}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value.slice(0, CHAR_LIMIT))}
                placeholder="E.g., Low salt, no onions, extra green mint sauce..."
                className="w-full bg-primary-cream/50 dark:bg-primary-darker border border-forest-green/10 dark:border-gold-500/10 focus:border-forest-green focus:dark:border-gold-500 focus:outline-none p-3 text-xs font-light text-forest-green dark:text-primary-cream rounded-sm resize-none"
              />
            </div>
          </div>

          {/* Sticky footer price calc */}
          <div className="border-t border-forest-green/10 dark:border-gold-500/15 p-6 bg-primary-cream dark:bg-surface-dark flex items-center justify-between gap-6 flex-shrink-0">
            {/* Quantity Selector */}
            <div className="flex items-center border border-forest-green/20 dark:border-gold-500/25 rounded-sm">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-3 text-forest-green dark:text-gold-500 hover:text-gold-600 transition-colors clickable"
                aria-label="Decrease quantity"
              >
                <Minus size={12} />
              </button>
              <span className="font-sans text-xs font-semibold px-4 select-none w-8 text-center text-forest-green dark:text-primary-cream">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="p-3 text-forest-green dark:text-gold-500 hover:text-gold-600 transition-colors clickable"
                aria-label="Increase quantity"
              >
                <Plus size={12} />
              </button>
            </div>

            {/* Submit add to cart button */}
            <button
              onClick={handleSubmit}
              className="flex-grow bg-forest-green dark:bg-gold-500 hover:bg-forest-green/95 dark:hover:bg-gold-600 text-[#F5F3EF] dark:text-primary-dark py-4 text-xs font-sans tracking-[0.25em] font-bold uppercase rounded-sm flex items-center justify-center gap-2 shadow-lg shadow-forest-green/15 dark:shadow-gold-500/10 transition-colors clickable"
            >
              <ShoppingBag size={12} /> Add to Cart · ₹{totalPrice.toLocaleString("en-IN")}
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
