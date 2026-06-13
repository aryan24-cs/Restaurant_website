"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 500); // Allow fadeout animation to complete
    }, 1500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-[#F5F3EF] flex flex-col items-center justify-center text-center px-6"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            <span className="font-serif text-[10px] tracking-[0.4em] uppercase text-forest-green/60">Welcome To</span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-widest text-forest-green uppercase font-light">
              Thaliwala
            </h1>
            <div className="w-16 h-[1px] bg-gold-500 my-2"></div>
            <span className="font-sans text-[9px] tracking-[0.25em] text-gold-600 uppercase font-medium">
              Michelin-Starred Fine Dining
            </span>
          </motion.div>
          
          {/* Progress loader */}
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-forest-green/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="h-full bg-gold-500"
            ></motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
