"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  onCartToggle: () => void;
  isDark: boolean;
  onThemeToggle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCartToggle, isDark, onThemeToggle }) => {
  const { totalCartItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const pathname = usePathname();
  const isMenuPage = pathname === "/menu";
  const isHomePage = pathname === "/";

  const navLinks = [
    { name: "Full Menu", href: "/menu" },
    { name: "About Us", href: isHomePage ? "#about" : "/#about" },
    { name: "Our Categories", href: isHomePage ? "#categories" : "/#categories" },
    { name: "Latest Showcase", href: isHomePage ? "#latest" : "/#latest" },
    { name: "Reservations", href: isMenuPage ? "#reservations" : (isHomePage ? "#reservations" : "/#reservations") }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 py-4 lg:py-6 px-6 lg:px-16 flex items-center justify-between ${
          scrolled
            ? "bg-primary-cream/80 dark:bg-primary-dark/80 backdrop-blur-md shadow-sm border-b border-forest-green/5 dark:border-gold-500/10"
            : "bg-transparent"
        }`}
      >
        {/* Left Side Taglines */}
        <div className="hidden lg:flex items-center gap-8 text-left">
          <span className="font-sans text-xs tracking-wider text-primary-dark/70 dark:text-gold-500/70 max-w-[150px] leading-tight font-light">
            One of our specialties is our hearty breakfast
          </span>
          <span className="font-sans text-xs tracking-wider text-primary-dark/70 dark:text-gold-500/70 uppercase font-light">
            Health & Safety
          </span>
        </div>

        {/* Center Logo */}
        <Link
          href="/"
          className="font-serif text-2xl lg:text-3xl tracking-widest text-primary-dark dark:text-gold-500 hover:text-gold-500 transition-colors lowercase font-light lg:absolute lg:left-1/2 lg:-translate-x-1/2 whitespace-nowrap"
        >
          thaliwala restaurant
        </Link>

        {/* Right Side Controls */}
        <div className="flex items-center gap-5 ml-auto lg:ml-0 font-sans text-xs uppercase tracking-wider text-primary-dark dark:text-gold-500 font-light">
          <Link href="/menu" className="hidden md:inline-block hover:text-gold-500 transition-colors lowercase clickable">menu</Link>
          <Link href={isMenuPage ? "#reservations" : "/#reservations"} className="hidden md:inline-block hover:text-gold-500 transition-colors lowercase clickable">reservations</Link>

          <div className="flex items-center gap-3 pl-2 border-l border-primary-dark/10 dark:border-gold-500/15">
            {/* Cart Badge */}
            <button
              onClick={onCartToggle}
              className="relative p-1.5 hover:text-gold-500 transition-colors clickable"
              aria-label="Cart trigger"
            >
              <ShoppingBag size={16} />
              {totalCartItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-forest-green dark:bg-gold-500 text-primary-cream dark:text-primary-dark text-[10px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center font-sans">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Double line hamburger Menu */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="flex items-center gap-2 hover:text-gold-500 transition-colors pl-1.5 clickable"
              aria-label="Menu drawer"
            >
              <span className="hidden sm:inline-block text-xs lowercase font-light">menu</span>
              <div className="flex flex-col gap-1.5 justify-center items-end w-5 h-4">
                <div className="w-5 h-[1.5px] bg-current"></div>
                <div className="w-3.5 h-[1.5px] bg-current"></div>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Full screen menu overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-primary-cream dark:bg-primary-dark flex flex-col justify-between p-8"
          >
            <div className="flex justify-between items-center">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-xl sm:text-2xl tracking-widest text-forest-green dark:text-gold-500 lowercase"
              >
                thaliwala restaurant
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-forest-green dark:text-primary-cream hover:text-gold-500 transition-colors flex items-center justify-center clickable"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col gap-6 my-auto text-left pl-6 sm:pl-16">
              {navLinks.map((link, idx) => (
                <Link key={link.name} href={link.href} passHref legacyBehavior>
                  <motion.a
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="font-serif text-4xl sm:text-5xl text-forest-green dark:text-primary-cream hover:text-gold-500 transition-colors uppercase flex items-center gap-4 cursor-pointer"
                  >
                    <span className="font-sans text-xs tracking-widest text-gold-500/50">0{idx + 1}</span>
                    {link.name}
                  </motion.a>
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-4 items-center">
              <div className="w-12 h-[1px] bg-gold-500/30"></div>
              <p className="font-sans text-xs text-forest-green/50 dark:text-text-muted uppercase tracking-wider">
                Near Taj Mahal, Tajganj, Agra · Tue - Sun: 12:00 - 23:30
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
