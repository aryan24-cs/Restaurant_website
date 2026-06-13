"use client";

import React, { useState } from "react";

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSuccess(true);
    setEmail("");

    setTimeout(() => {
      setSuccess(false);
    }, 4500);
  };

  return (
    <section className="py-20 lg:py-32 px-6 lg:px-16 bg-[#F9F7F4] dark:bg-[#111111] transition-colors duration-300 border-t border-forest-green/5 text-center">
      <div className="max-w-xl mx-auto flex flex-col items-center">
        
        <div className="font-mono text-xs text-forest-green/40 dark:text-gold-500/40 mb-4 tracking-wider">
          07 / Newsletter
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-forest-green dark:text-primary-cream font-light mb-4 uppercase">
          Let's Connect With Us
        </h2>
        
        <p className="font-sans text-xs sm:text-sm text-forest-green/60 dark:text-text-muted leading-relaxed font-light mb-8 max-w-sm">
          Subscribe to receive notifications of upcoming micro-seasonal menu changes, private dining events, and chef's classes.
        </p>

        {success ? (
          <div className="w-full bg-forest-green/5 dark:bg-gold-500/5 border border-forest-green/10 dark:border-gold-500/10 p-4 rounded-sm animate-fade-in text-xs font-sans text-forest-green dark:text-gold-500 font-semibold select-none">
            ✓ Subscription Confirmed! Welcome to the Thaliwala club.
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex items-center w-full max-w-md border-b border-primary-dark/20 dark:border-gold-500/20 py-2 mt-4 mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your e-mail"
              className="appearance-none bg-transparent border-none w-full text-primary-dark dark:text-primary-cream mr-3 py-1.5 px-2 leading-tight focus:outline-none text-sm font-light placeholder-primary-dark/40 dark:placeholder-gold-500/40"
            />
            <button
              type="submit"
              className="flex-shrink-0 bg-primary-dark dark:bg-gold-500 text-primary-cream dark:text-primary-dark text-xs font-sans tracking-[0.2em] font-bold uppercase py-2.5 px-6 rounded-full hover:scale-103 transition-transform clickable whitespace-nowrap"
            >
              SUBSCRIBE NOW!
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
