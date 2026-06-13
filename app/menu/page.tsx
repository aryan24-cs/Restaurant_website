"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { MenuSection } from "@/components/MenuSection";
import { Footer } from "@/components/Footer";
import { CustomizationModal } from "@/components/CustomizationModal";
import { CartDrawer } from "@/components/CartDrawer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { TajMahalSketch } from "@/components/TajMahalSketch";
import { Reservation } from "@/components/Reservation";
import { useRouter } from "next/navigation";
import { MenuItem as MenuItemType } from "@/data/menu";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MenuPage() {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customizingDish, setCustomizingDish] = useState<MenuItemType | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { totalCartItems, grandTotal, addToCart } = useCart();

  // Lock to light mode
  useEffect(() => {
    setIsDark(false);
    document.documentElement.classList.remove("dark");
  }, []);

  const handleThemeToggle = () => {};

  // Scroll listener for back-to-top
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > window.innerHeight * 0.3);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Custom cursor
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 1023px)").matches;
    if (isMobile) return;

    const cursor = document.createElement("div");
    cursor.className = "custom-cursor hidden lg:block";
    const ring = document.createElement("div");
    ring.className = "custom-cursor-ring hidden lg:block";

    document.body.appendChild(cursor);
    document.body.appendChild(ring);

    const moveCursor = (e: MouseEvent) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      ring.animate(
        { left: `${e.clientX}px`, top: `${e.clientY}px` },
        { duration: 150, fill: "forwards" }
      );
    };

    const handleHoverStart = () => document.body.classList.add("cursor-hover");
    const handleHoverEnd = () => document.body.classList.remove("cursor-hover");

    window.addEventListener("mousemove", moveCursor);

    const bindCursorHovers = () => {
      const targets = document.querySelectorAll(
        'a, button, input, select, textarea, [role="button"], label, .clickable'
      );
      targets.forEach((el) => {
        el.addEventListener("mouseenter", handleHoverStart);
        el.addEventListener("mouseleave", handleHoverEnd);
      });
    };

    bindCursorHovers();
    const observer = new MutationObserver(bindCursorHovers);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      observer.disconnect();
      cursor.remove();
      ring.remove();
    };
  }, []);

  const handleOpenCustomization = (dish: MenuItemType) => {
    setCustomizingDish(dish);
  };

  const handleAddCustomizedToCart = (
    dish: MenuItemType,
    variant: any,
    addons: any[],
    spice: string | null,
    notes: string,
    qty: number
  ) => {
    addToCart(dish, variant, addons, spice, notes, qty);
    setCustomizingDish(null);
  };

  const handleOpenCheckout = () => {
    setIsCartOpen(false);
    router.push("/checkout");
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between">
      {/* Sticky Navbar */}
      <Navbar
        onCartToggle={() => setIsCartOpen(true)}
        isDark={isDark}
        onThemeToggle={handleThemeToggle}
      />

      <main className="flex-grow">
        {/* Menu Page Hero Banner */}
        <section className="relative flex flex-col justify-center px-6 lg:px-16 pt-32 pb-16 bg-primary-cream dark:bg-primary-dark transition-colors duration-300 overflow-hidden border-b border-forest-green/5">
          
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
              {/* Pure Veg badge */}
              <div className="flex items-center justify-center gap-2 mb-6">
                <div className="w-5 h-5 border-2 border-gold-500 rounded-sm flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-gold-500"></div>
                </div>
                <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-forest-green dark:text-gold-500/80 font-bold">
                  100% Pure Vegetarian
                </span>
              </div>

              <h1 className="font-serif text-[42px] sm:text-7xl lg:text-[105px] font-light tracking-tight leading-[1.05] text-primary-dark dark:text-primary-cream uppercase">
                OUR{" "}
                <span className="inline-block align-middle w-12 h-12 sm:w-20 sm:h-20 mx-1.5 sm:mx-3 rounded-full overflow-hidden border border-gold-500 relative animate-float">
                  <img
                    src="https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=150&h=150&fit=crop"
                    alt="Paneer Tikka Crop"
                    className="w-full h-full object-cover"
                  />
                </span>{" "}
                ROYAL <br />
                VEGETARIAN FEAST
              </h1>
            </div>

            {/* Middle/Bottom: Grid layout matching reference */}
            <div className="relative mt-8 sm:mt-12 w-full">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
                
                {/* Left Column (Col 1-4): Large Main Course Plate + Yellow Crescent */}
                <div className="lg:col-span-4 flex justify-center lg:justify-start">
                  <div className="relative w-60 h-60 sm:w-76 sm:h-76 select-none">
                    {/* Crescent background shape (yellow/orange moon) */}
                    <div className="absolute top-0 -left-6 w-44 sm:w-56 h-44 sm:h-56 rounded-full bg-[#EAA335] opacity-90 -z-10"></div>
                    
                    {/* Actual main course plate image */}
                    <div className="w-full h-full rounded-full overflow-hidden border border-primary-cream dark:border-primary-dark shadow-[0_15px_40px_rgba(0,0,0,0.12)] bg-primary-cream">
                      <img
                        src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&h=500&fit=crop"
                        alt="Royal Biryani Plate"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Center Column (Col 5-9): View Menu button & vertical/horizontal lines */}
                <div className="lg:col-span-5 flex flex-col items-start relative text-left">
                  {/* Horizontal line running behind View Menu button */}
                  <div className="w-full h-[1px] bg-primary-dark/15 dark:bg-gold-500/15 mb-6 relative">
                    {/* View Menu circle sitting on the line */}
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 lg:left-12 lg:translate-x-0 z-20">
                      <button
                        onClick={() => {
                          const menuSection = document.getElementById("menu");
                          if (menuSection) {
                            menuSection.scrollIntoView({ behavior: "smooth" });
                          }
                        }}
                        className="w-24 h-24 bg-primary-dark dark:bg-gold-500 text-primary-cream dark:text-primary-dark rounded-full flex flex-col items-center justify-center text-[11px] font-sans tracking-[0.2em] font-bold uppercase transition-transform hover:scale-105 duration-300 shadow-xl clickable"
                      >
                        View<br />Menu
                      </button>
                    </div>
                  </div>

                  {/* Index "02" and Description below the line */}
                  <div className="pt-6 pl-0 lg:pl-12">
                    <span className="font-serif text-xs font-semibold text-primary-dark dark:text-gold-500 block mb-4">
                      02 / MENU
                    </span>
                    <p className="font-sans text-sm text-primary-dark/70 dark:text-text-muted leading-relaxed font-light max-w-sm">
                      Authentic vegetarian delicacies crafted with love in the heart of Tajganj, Agra — where Mughal heritage meets pure vegetarian artistry. Savor paneer, tandoori specialties, and freshly baked breads.
                    </p>
                  </div>
                </div>

                {/* Right Column (Col 10-12): Small Dessert plate, Crescent, and ratings stack */}
                <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end gap-6 justify-between lg:justify-start w-full border-t lg:border-t-0 lg:border-l border-primary-dark/10 dark:border-gold-500/10 pt-6 lg:pt-0 lg:pl-8">
                  
                  {/* Ratings Stack */}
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
                      <span className="font-bold text-primary-dark dark:text-gold-500 block">Agra's Finest Ratings</span>
                      <span className="text-primary-dark/40 dark:text-text-muted text-[10px] uppercase tracking-wider font-light">100% Pure Vegetarian</span>
                    </div>
                  </div>

                  {/* Side Dessert Plate with green crescent */}
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 select-none flex-shrink-0 lg:mt-4">
                    {/* Green crescent shape peeking out on its left */}
                    <div className="absolute top-2 -left-4 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#1A3C34] opacity-90 -z-10"></div>
                    <div className="w-full h-full rounded-full overflow-hidden border border-primary-cream dark:border-primary-dark shadow-[0_10px_25px_rgba(0,0,0,0.1)] bg-primary-cream">
                      <img
                        src="https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=200&h=200&fit=crop"
                        alt="Traditional Indian Dessert"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>

          {/* Bottom gradient fade */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-primary-cream to-transparent pointer-events-none" />
        </section>

        {/* Full Menu Section */}
        <MenuSection onAddClick={handleOpenCustomization} />

        {/* Reservation Section */}
        <Reservation />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />

      {/* Sticky Bottom Bar for Mobile */}
      <AnimatePresence>
        {totalCartItems > 0 && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            className="fixed bottom-0 left-0 w-full z-40 bg-forest-green text-primary-cream p-4 flex items-center justify-between shadow-2xl md:hidden font-sans border-t border-gold-500/20"
          >
            <div className="flex flex-col text-left">
              <span className="text-[10px] tracking-wider uppercase font-bold opacity-80">Active Cart Order</span>
              <span className="text-sm font-serif font-bold">
                {totalCartItems} Items · ₹{grandTotal.toLocaleString("en-IN")}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(true)}
              className="bg-primary-cream text-forest-green font-sans text-[10px] font-bold tracking-[0.2em] uppercase px-5 py-2.5 rounded-sm clickable"
            >
              View Order
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-24 right-6 z-40 bg-primary-cream border border-forest-green/10 text-forest-green p-3 rounded-full shadow-lg hover:border-gold-500 transition-colors clickable"
            aria-label="Scroll back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Modals */}
      <CustomizationModal
        item={customizingDish}
        onClose={() => setCustomizingDish(null)}
        onAdd={handleAddCustomizedToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckoutToggle={handleOpenCheckout}
      />
    </div>
  );
}
