"use client";

import React from "react";
import Link from "next/link";
import { TajMahalSketch } from "./TajMahalSketch";

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#FDFCFB] text-primary-dark/80 border-t border-forest-green/10 pt-16 pb-8 px-6 lg:px-16 text-left select-none z-10 overflow-hidden">
      {/* Taj Mahal Sketch Background */}
      <div className="absolute bottom-0 right-0 pointer-events-none select-none translate-y-[15%] translate-x-[5%]">
        <TajMahalSketch
          className="w-[600px] h-auto lg:w-[800px]"
          color="#1A3C34"
          opacity={0.035}
        />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16 mb-16 relative z-10">
        
        {/* Col 1: Logo & description */}
        <div className="lg:col-span-4 flex flex-col items-start">
          <h3 className="font-serif text-2xl tracking-widest text-forest-green uppercase mb-4">Thaliwala Restaurant</h3>
          <p className="font-sans text-xs text-primary-dark/65 leading-relaxed font-light mb-6 max-w-sm">
            Experience authentic pure vegetarian cuisine rooted in Agra’s Mughal culinary heritage. Handcrafted recipes with locally sourced ingredients from the city of the Taj Mahal.
          </p>
          {/* Social icons */}
          <div className="flex gap-4 items-center">
            {[
              {
                icon: (
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                ),
                href: "https://instagram.com"
              },
              {
                icon: (
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                ),
                href: "https://facebook.com"
              },
              {
                icon: (
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                ),
                href: "https://twitter.com"
              },
              {
                icon: (
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                  </svg>
                ),
                href: "https://youtube.com"
              }
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-forest-green/20 hover:border-gold-500 hover:text-gold-500 flex items-center justify-center text-forest-green/75 transition-colors clickable"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="lg:col-span-2">
          <h4 className="font-sans text-xs font-bold tracking-widest text-forest-green uppercase mb-6">Quick Links</h4>
          <div className="flex flex-col gap-3 font-sans text-xs font-light">
            {[
              { label: "Home", href: "/" },
              { label: "Full Menu", href: "/menu" },
              { label: "About Us", href: "/#about" },
              { label: "Reservations", href: "/#reservations" },
              { label: "Latest Showcase", href: "/#latest" }
            ].map((link) => (
              <Link key={link.label} href={link.href} className="text-primary-dark/65 hover:text-gold-600 transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Col 3: Contact Info */}
        <div className="lg:col-span-3">
          <h4 className="font-sans text-xs font-bold tracking-widest text-forest-green uppercase mb-6">Contact Info</h4>
          <div className="flex flex-col gap-3 font-sans text-xs font-light text-primary-dark/65">
            <p>📍 Near Taj Mahal, Tajganj, Agra, UP 282001</p>
            <p>📞 Phone: +91 562 255-0199</p>
            <p>✉️ Email: contact@thaliwala-agra.com</p>
            <p>⏰ Tue - Sun: 12:00 - 23:30</p>
          </div>
        </div>

        {/* Col 4: App downloads */}
        <div className="lg:col-span-3 flex flex-col items-start">
          <h4 className="font-sans text-xs font-bold tracking-widest text-forest-green uppercase mb-6">Download App</h4>
          <p className="font-sans text-xs font-light text-primary-dark/65 mb-4 max-w-[200px]">
            Download the Thaliwala app for express home delivery services.
          </p>
          {/* App download badges */}
          <div className="flex flex-col gap-2.5 w-full max-w-[150px]">
            <a
              href="https://apple.com/app-store"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-cream/50 border border-forest-green/10 hover:border-forest-green/30 p-2 flex items-center justify-center rounded-sm transition-colors clickable"
            >
              <div className="text-left font-sans select-none">
                <div className="text-[9px] text-primary-dark/50 uppercase tracking-widest leading-none">Download on the</div>
                <div className="text-[10px] text-primary-dark font-bold leading-tight">App Store</div>
              </div>
            </a>
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-cream/50 border border-forest-green/10 hover:border-forest-green/30 p-2 flex items-center justify-center rounded-sm transition-colors clickable"
            >
              <div className="text-left font-sans select-none">
                <div className="text-[9px] text-primary-dark/50 uppercase tracking-widest leading-none">Get it on</div>
                <div className="text-[10px] text-primary-dark font-bold leading-tight">Google Play</div>
              </div>
            </a>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-forest-green/15 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
        <span className="font-sans text-xs text-primary-dark/50 font-light">
          © {new Date().getFullYear()} Thaliwala Restaurant. All Rights Reserved.
        </span>
        <div className="flex gap-4 font-sans text-xs text-primary-dark/50 font-light">
          <a href="#" className="hover:text-gold-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold-600 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
