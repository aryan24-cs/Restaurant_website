"use client";
import React, { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface CategoryItem {
  id: string;
  name: string;
  desc: string;
  itemsCount: number;
  image: string;
  signature: string;
}

const categoriesData: CategoryItem[] = [
  {
    id: "starters",
    name: "Starters",
    desc: "Aromatic clay-oven starters, crispy samosa bites, and velvety golden paneer tikkas.",
    itemsCount: 8,
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&h=1000&fit=crop",
    signature: "Paneer Tikka"
  },
  {
    id: "mains",
    name: "Main Course",
    desc: "Rich slow-simmered cottage cheese curries, house-special koftas, and creamy black lentil dal.",
    itemsCount: 5,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=1000&fit=crop",
    signature: "Paneer Butter Masala"
  },
  {
    id: "kebabs",
    name: "Kebabs",
    desc: "Spicy fire-roasted soya chaap, charcoal grilled mushroom skewers, and seasoned veg seekh.",
    itemsCount: 6,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=1000&fit=crop",
    signature: "Soya Malai Chaap"
  },
  {
    id: "breads",
    name: "Breads",
    desc: "Clay-oven baked butter naans, soft rotis, and layered flatbreads brushed with pure organic ghee.",
    itemsCount: 4,
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=800&h=1000&fit=crop",
    signature: "Butter Naan"
  },
  {
    id: "biryanis",
    name: "Biryanis",
    desc: "Fragrant saffron basmati rice layers slow dum-cooked with paneer, vegetables, and exotic spices.",
    itemsCount: 5,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&h=1000&fit=crop",
    signature: "Thaliwala Special Veg Biryani"
  },
  {
    id: "desserts",
    name: "Desserts",
    desc: "Aromatic sugar milk dumplings, cold saffron rasmalais, and traditional hot gulab jamuns.",
    itemsCount: 4,
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&h=1000&fit=crop",
    signature: "Classic Gulab Jamun"
  },
  {
    id: "beverages",
    name: "Beverages",
    desc: "Creamy clay-pot mango lassis, spiced ginger masala chais, and chilled coolers.",
    itemsCount: 5,
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=800&h=1000&fit=crop",
    signature: "Mango Lassi"
  },
  {
    id: "combos",
    name: "Combos",
    desc: "Curated multi-course gastronomy boards and custom catering combinations.",
    itemsCount: 2,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=1000&fit=crop",
    signature: "Thaliwala Special Combo Platter"
  }
];

export const Categories: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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
  }, []);

  return (
    <section
      id="categories"
      ref={sectionRef}
      className="scroll-reveal py-24 lg:py-32 px-6 lg:px-16 bg-[#FDFCFB] dark:bg-primary-dark transition-colors duration-300 border-t border-primary-dark/5"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-b border-forest-green/10 dark:border-gold-500/10 pb-8 mb-16 text-left">
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm text-forest-green/40 dark:text-gold-500/40">02</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-forest-green dark:text-primary-cream font-light uppercase">
              Our Gastronomy Categories
            </h2>
          </div>
          <p className="font-sans text-xs sm:text-sm tracking-widest text-forest-green/60 dark:text-text-muted uppercase max-w-xs leading-relaxed font-light mt-4 sm:mt-0">
            100% pure vegetarian options, slow-cooked in traditional heritage style.
          </p>
        </div>

        {/* Categories Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categoriesData.map((cat, idx) => (
            <motion.a
              key={cat.id}
              href={`/menu#menu-${cat.id}`}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="group relative h-96 w-full rounded-sm overflow-hidden border border-forest-green/10 dark:border-gold-500/10 bg-primary-dark shadow-md flex flex-col justify-end text-left select-none clickable"
            >
              {/* Background image */}
              <div className="absolute inset-0 w-full h-full overflow-hidden select-none">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover scale-102 group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              {/* Day Theme Gradient Overlay - dark gradient to read text clearly */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-primary-dark/40 to-transparent"></div>

              {/* Item Count Badge */}
              <div className="absolute top-4 right-4 bg-gold-500/90 text-primary-dark text-[9px] font-sans font-bold tracking-widest px-2.5 py-1 uppercase rounded-sm shadow-sm select-none">
                {cat.itemsCount} Items
              </div>

              {/* Text & Meta details over image */}
              <div className="relative z-10 p-6">
                <span className="font-mono text-[9px] tracking-[0.25em] text-gold-500 uppercase font-semibold block mb-1">
                  0{idx + 1} / Category
                </span>
                
                <h3 className="font-serif text-2xl text-primary-cream uppercase font-semibold mb-2 group-hover:text-gold-500 transition-colors duration-300">
                  {cat.name}
                </h3>
                
                <p className="font-sans text-[11px] text-primary-cream/75 leading-relaxed font-light mb-4 line-clamp-2">
                  {cat.desc}
                </p>

                <div className="flex justify-between items-center border-t border-primary-cream/15 pt-3 mt-1">
                  <div className="text-left">
                    <span className="font-sans text-[8px] tracking-widest text-primary-cream/50 uppercase block">Signature</span>
                    <span className="font-serif text-xs text-gold-500 font-medium">{cat.signature}</span>
                  </div>
                  
                  <span className="flex items-center gap-1 font-sans text-[9px] tracking-widest uppercase text-primary-cream hover:text-gold-500 font-bold transition-colors">
                    Explore <ArrowRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};
