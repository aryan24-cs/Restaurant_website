"use client";

import React, { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

export const ViewLatest: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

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

    const el = ref.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  const latestItems = [
    {
      cuisine: "Italian",
      desc: "Delicate fresh pasta hand-cut and simmered in olive and basil ragù.",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&h=300&fit=crop"
    },
    {
      cuisine: "Chinese",
      desc: "Authentic wok-fried recipes with hand-ground spices and organic bok choy.",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=300&h=300&fit=crop"
    },
    {
      cuisine: "Asian",
      desc: "A combination of coconut curry recipes with kokum and fresh coriander leaves.",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=300&fit=crop"
    },
    {
      cuisine: "Japanese",
      desc: "Miso-marinated black cod cooked over binchotan charcoal.",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300&h=300&fit=crop"
    }
  ];

  return (
    <section
      id="latest"
      ref={ref}
      className="scroll-reveal py-20 lg:py-32 px-6 lg:px-16 bg-primary-cream dark:bg-primary-dark transition-colors duration-300 border-t border-forest-green/5"
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="text-left mb-16">
          <div className="font-mono text-xs text-forest-green/40 dark:text-gold-500/40 mb-4 tracking-wider">
            03 / Showcase
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-forest-green dark:text-primary-cream font-light uppercase">
            View All Latest
          </h2>
        </div>

        {/* Asymmetric layout with center circular platter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column (Col 1-4): Cuisine description paragraphs & inline links */}
          <div className="lg:col-span-4 flex flex-col gap-10 text-left">
            <div>
              <p className="font-sans text-sm text-primary-dark/70 dark:text-text-muted leading-relaxed font-light mb-4">
                At Maison, we strive to create a warm and welcoming dining experience where every guest feels like family.
              </p>
              <a
                href="/menu"
                className="inline-flex items-center gap-2 font-serif text-base text-primary-dark dark:text-gold-500 hover:text-gold-600 dark:hover:text-gold-400 font-medium transition-colors border-b border-primary-dark/15 dark:border-gold-500/15 pb-1 clickable group"
              >
                Italian <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
              </a>
            </div>
            
            <div className="w-full h-[1px] bg-primary-dark/10 dark:bg-gold-500/10"></div>

            <div>
              <p className="font-sans text-sm text-primary-dark/70 dark:text-text-muted leading-relaxed font-light mb-4">
                We also offer a wide range of kebab plates, including lamb, beef, and chicken options, all grilled to perfection over charcoal.
              </p>
              <a
                href="/menu"
                className="inline-flex items-center gap-2 font-serif text-base text-primary-dark dark:text-gold-500 hover:text-gold-600 dark:hover:text-gold-400 font-medium transition-colors border-b border-primary-dark/15 dark:border-gold-500/15 pb-1 clickable group"
              >
                Asian <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
              </a>
            </div>
          </div>

          {/* Center Column (Col 5-8): Large circular platter with yellow crescent */}
          <div className="lg:col-span-4 flex justify-center relative select-none my-8 lg:my-0">
            {/* Orange/Yellow crescent behind */}
            <div className="absolute top-4 -left-4 w-44 sm:w-56 h-44 sm:h-56 rounded-full bg-[#EAA335] opacity-90 -z-10 animate-float"></div>
            
            <div className="w-64 h-64 sm:w-76 sm:h-76 rounded-full overflow-hidden border-2 border-primary-cream dark:border-primary-dark shadow-[0_15px_45px_rgba(0,0,0,0.15)] bg-primary-cream">
              <img
                src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&h=500&fit=crop"
                alt="Featured fish platter"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column (Col 9-12): Cuisine description paragraphs & inline links */}
          <div className="lg:col-span-4 flex flex-col gap-10 text-left lg:pl-6">
            <div>
              <p className="font-sans text-sm text-primary-dark/70 dark:text-text-muted leading-relaxed font-light mb-4">
                Our dips and sauces, including smoky baba ganoush, hummus, and tzatziki, are handcrafted daily using cold-pressed olive oils.
              </p>
              <a
                href="/menu"
                className="inline-flex items-center gap-2 font-serif text-base text-primary-dark dark:text-gold-500 hover:text-gold-600 dark:hover:text-gold-400 font-medium transition-colors border-b border-primary-dark/15 dark:border-gold-500/15 pb-1 clickable group"
              >
                Chinese <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
              </a>
            </div>

            <div className="w-full h-[1px] bg-primary-dark/10 dark:bg-gold-500/10"></div>

            <div>
              <p className="font-sans text-sm text-primary-dark/70 dark:text-text-muted leading-relaxed font-light mb-4">
                The perfect complement to any meal. And for dessert, we offer a variety of homemade pastries, sweets, and organic treats.
              </p>
              <a
                href="/menu"
                className="inline-flex items-center gap-2 font-serif text-base text-primary-dark dark:text-gold-500 hover:text-gold-600 dark:hover:text-gold-400 font-medium transition-colors border-b border-primary-dark/15 dark:border-gold-500/15 pb-1 clickable group"
              >
                Japanese <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
