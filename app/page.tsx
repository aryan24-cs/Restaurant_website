"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Categories } from "@/components/Categories";
import { ViewLatest } from "@/components/ViewLatest";
import { ExploreRealTaste } from "@/components/ExploreRealTaste";

import { Reservation } from "@/components/Reservation";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

import { CartDrawer } from "@/components/CartDrawer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { useRouter } from "next/navigation";

import { ShoppingBag, ArrowUp, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { totalCartItems, grandTotal, addToCart, cartItems } = useCart();

  // Lock to light mode (Day theme)
  useEffect(() => {
    setIsDark(false);
    document.documentElement.classList.remove("dark");
    localStorage.setItem("ifood_theme", "light");
  }, []);

  const handleThemeToggle = () => {
    // Theme locked to day theme (light)
  };

  // Scroll listener for reveal transitions and back to top
  useEffect(() => {
    const handleScroll = () => {
      // Reveal animations
      const elements = document.querySelectorAll(".scroll-reveal");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.85) {
          el.classList.add("revealed");
        }
      });

      // Back to top visibility
      if (window.scrollY > window.innerHeight * 0.5) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Trigger initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  // Performance-optimized custom inertia cursor
  useEffect(() => {
    if (loading) return;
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
        {
          left: `${e.clientX}px`,
          top: `${e.clientY}px`
        },
        { duration: 150, fill: "forwards" }
      );
    };

    const handleHoverStart = () => {
      document.body.classList.add("cursor-hover");
    };
    const handleHoverEnd = () => {
      document.body.classList.remove("cursor-hover");
    };

    window.addEventListener("mousemove", moveCursor);

    // Bind custom cursor animations to clickable targets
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
  }, [loading]);



  const handleOpenCheckout = () => {
    setIsCartOpen(false);
    router.push("/checkout");
  };

  return (
    <>
      <LoadingScreen onComplete={() => setLoading(false)} />

      {!loading && (
        <div className="relative min-h-screen flex flex-col justify-between">
          {/* Sticky Navbar */}
          <Navbar
            onCartToggle={() => setIsCartOpen(true)}
            isDark={isDark}
            onThemeToggle={handleThemeToggle}
          />

          {/* Page body content sections */}
          <main className="flex-grow">
            <Hero />
            <Experience />
            <Categories />
            <ViewLatest />
            <ExploreRealTaste />


            {/* Testimonials Review Strip */}
            <section className="scroll-reveal py-20 lg:py-32 px-6 lg:px-16 bg-[#F9F7F4] dark:bg-[#111111] transition-colors duration-300 border-t border-forest-green/5">
              <div className="max-w-7xl mx-auto text-center">
                <span className="font-mono text-xs text-forest-green/40 dark:text-gold-500/40 mb-4 tracking-wider uppercase">05 / Reviews</span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-forest-green dark:text-primary-cream font-light uppercase mb-16">
                  Thaliwala Reviews
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                  {[
                    {
                      name: "Aarav Sharma",
                      initials: "AS",
                      quote: "The tandoor items are cooked to absolute perfection. The Butter Chicken is creamy and not overly sweet, matching authentic flavors beautifully."
                    },
                    {
                      name: "Elena Rostova",
                      initials: "ER",
                      quote: "An editorial masterpiece in gastronomy. The hummus and pita felt like velvet, and the Mango Lassi was a gold standard. Stunning dark mode design too!"
                    },
                    {
                      name: "Chef Marcus Lin",
                      initials: "ML",
                      quote: "As a fellow culinarian, I am deeply impressed by Thaliwala's dedication to organic farm networks. The Adana Kebab was tender and spice-tempered flawlessly."
                    }
                  ].map((review, idx) => (
                    <div
                      key={idx}
                      className="bg-[#FDFCFB] dark:bg-surface-dark border border-forest-green/5 dark:border-gold-500/10 p-6 flex flex-col justify-between min-h-[220px] rounded-sm hover:border-gold-500/30 transition-all duration-300 shadow-sm"
                    >
                      <div>
                        <div className="flex gap-1 mb-4 text-gold-500">
                          {Array(5).fill(null).map((_, i) => (
                            <Star key={i} size={10} fill="currentColor" />
                          ))}
                        </div>
                        <p className="font-serif text-sm italic text-forest-green/80 dark:text-gold-400/80 leading-relaxed font-light mb-6">
                          "{review.quote}"
                        </p>
                      </div>
                      <div className="flex items-center gap-3 border-t border-forest-green/5 dark:border-gold-500/5 pt-4">
                        <div className="w-8 h-8 rounded-full bg-forest-green/5 dark:bg-gold-500/10 border border-forest-green/10 dark:border-gold-500/20 flex items-center justify-center text-forest-green dark:text-gold-500 text-[10px] font-bold">
                          {review.initials}
                        </div>
                        <div>
                          <h4 className="font-serif text-xs text-forest-green dark:text-primary-cream font-medium">{review.name}</h4>
                          <span className="font-sans text-[8px] text-forest-green/40 dark:text-text-muted tracking-widest uppercase">Verified Patron</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Table booking */}
            <Reservation />

            {/* Newsletter */}
            <Newsletter />
          </main>

          {/* Footer details */}
          <Footer />

          {/* Floating WhatsApp Quick Order Support */}
          <FloatingWhatsApp />

          {/* Sticky Bottom Bar for Mobile when cart has items */}
          <AnimatePresence>
            {totalCartItems > 0 && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                className="fixed bottom-0 left-0 w-full z-40 bg-forest-green dark:bg-gold-500 text-primary-cream dark:text-primary-dark p-4 flex items-center justify-between shadow-2xl md:hidden font-sans border-t border-gold-500/20"
              >
                <div className="flex flex-col text-left">
                  <span className="text-[10px] tracking-wider uppercase font-bold opacity-80">Active Cart Order</span>
                  <span className="text-sm font-serif font-bold">
                    {totalCartItems} Items · ₹{grandTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="bg-primary-cream dark:bg-primary-dark text-forest-green dark:text-gold-500 font-sans text-[10px] font-bold tracking-[0.2em] uppercase px-5 py-2.5 rounded-sm clickable"
                >
                  View Order
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Back to top button */}
          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="fixed bottom-24 right-6 z-40 bg-primary-cream dark:bg-surface-dark border border-forest-green/10 dark:border-gold-500/20 text-forest-green dark:text-gold-500 p-3 rounded-full shadow-lg hover:border-gold-500 transition-colors clickable"
                aria-label="Scroll back to top"
              >
                <ArrowUp size={16} />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Side sheets */}

          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            onCheckoutToggle={handleOpenCheckout}
          />
        </div>
      )}
    </>
  );
}
