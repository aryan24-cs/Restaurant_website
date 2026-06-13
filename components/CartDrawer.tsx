"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckoutToggle: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  onCheckoutToggle
}) => {
  const {
    cartItems,
    updateCartItemQty,
    removeCartItem,
    subtotal,
    tax,
    deliveryFee,
    grandTotal,
  } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 pointer-events-none">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary-dark/35 backdrop-blur-md pointer-events-auto"
          ></motion.div>

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: "easeOut", duration: 0.3 }}
            className="absolute top-0 right-0 h-full w-full sm:w-[460px] bg-primary-cream dark:bg-surface-dark border-l border-forest-green/10 dark:border-gold-500/15 shadow-2xl p-6 sm:p-8 flex flex-col justify-between pointer-events-auto"
          >
            <div>
              {/* Drawer Header */}
              <div className="flex justify-between items-center border-b border-forest-green/10 dark:border-gold-500/10 pb-5 mb-6">
                <div className="flex items-center gap-3">
                  <ShoppingBag size={20} className="text-forest-green dark:text-gold-500" />
                  <h3 className="font-serif text-xl text-forest-green dark:text-primary-cream font-medium">Your Table Order</h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-forest-green dark:text-primary-cream hover:text-gold-500 transition-colors flex items-center justify-center clickable"
                  aria-label="Close cart drawer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Items List */}
              <div className="overflow-y-auto max-h-[55vh] pr-2 flex flex-col gap-4">
                {cartItems.length === 0 ? (
                  <div className="py-20 text-center flex flex-col items-center justify-center select-none">
                    <div className="w-16 h-16 rounded-full border border-forest-green/10 dark:border-gold-500/15 flex items-center justify-center text-forest-green/30 dark:text-gold-500/30 mb-6 animate-pulse">
                      <ShoppingBag size={24} />
                    </div>
                    <h4 className="font-serif text-lg text-forest-green dark:text-primary-cream mb-2">Your table is empty</h4>
                    <p className="font-sans text-xs text-forest-green/50 dark:text-text-muted max-w-[240px] leading-relaxed">
                      Thaliwala culinary experiences await. Select items from our menu to start ordering.
                    </p>
                    <button
                      onClick={onClose}
                      className="font-sans text-[10px] tracking-[0.2em] uppercase text-forest-green dark:text-gold-500 hover:text-gold-600 mt-6 transition-colors underline clickable"
                    >
                      Browse Menu
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.uniqueId}
                      className="flex gap-4 border-b border-forest-green/5 dark:border-gold-500/5 pb-4 items-start text-left"
                    >
                      <div className="w-16 h-16 rounded-full overflow-hidden border border-gold-500/10 flex-shrink-0 bg-primary-cream/50 dark:bg-primary-dark">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>

                      <div className="flex-grow">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h4 className="font-serif text-sm text-forest-green dark:text-primary-cream font-medium leading-tight mb-1">
                              {item.name}
                            </h4>
                            {item.variant && (
                              <span className="font-sans text-[9px] tracking-wider text-forest-green/60 dark:text-gold-500/80 uppercase block">
                                {item.variant.name}
                              </span>
                            )}
                          </div>
                          <button
                            onClick={() => removeCartItem(item.uniqueId)}
                            className="text-forest-green/40 dark:text-text-muted hover:text-red-500 p-1 transition-colors clickable"
                            aria-label="Remove item from cart"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>

                        {/* Addons Summary */}
                        {item.addons.length > 0 && (
                          <div className="font-sans text-[9px] text-forest-green/50 dark:text-text-muted font-light mt-1.5 flex flex-wrap gap-x-2">
                            <span className="text-forest-green/70 dark:text-gold-500/70 font-semibold">Addons:</span>
                            {item.addons.map((a) => `${a.name} (+₹${a.price})`).join(", ")}
                          </div>
                        )}

                        {/* Spice & request note */}
                        {(item.spiceLevel || item.specialInstructions) && (
                          <div className="font-sans text-[9px] text-forest-green/50 dark:text-text-muted font-light mt-1 flex flex-col gap-0.5">
                            {item.spiceLevel && <span>Spice: {item.spiceLevel}</span>}
                            {item.specialInstructions && <span className="italic">"{item.specialInstructions}"</span>}
                          </div>
                        )}

                        {/* Quantity and pricing */}
                        <div className="flex justify-between items-center mt-3">
                          <div className="flex items-center border border-forest-green/10 dark:border-gold-500/10 rounded-sm">
                            <button
                              onClick={() => updateCartItemQty(item.uniqueId, -1)}
                              className="px-2.5 py-1 text-forest-green dark:text-gold-500 hover:text-gold-600 transition-colors clickable"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="font-sans text-[10px] px-2 text-forest-green dark:text-primary-cream">{item.qty}</span>
                            <button
                              onClick={() => updateCartItemQty(item.uniqueId, 1)}
                              className="px-2.5 py-1 text-forest-green dark:text-gold-500 hover:text-gold-600 transition-colors clickable"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                          <span className="font-serif text-xs text-forest-green dark:text-gold-500 font-semibold">
                            ₹{item.itemTotal.toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Sticky Cart Summary Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-forest-green/10 dark:border-gold-500/15 pt-6 bg-primary-cream dark:bg-surface-dark">
                <div className="flex flex-col gap-2.5 mb-6 text-left">
                  <div className="flex justify-between text-xs font-sans text-forest-green/60 dark:text-text-muted">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-xs font-sans text-forest-green/60 dark:text-text-muted">
                    <span>Taxes (5% GST)</span>
                    <span>₹{tax.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-xs font-sans text-forest-green/60 dark:text-text-muted">
                    <span>Delivery Fee</span>
                    <span>{deliveryFee > 0 ? `₹${deliveryFee}` : "FREE"}</span>
                  </div>
                  
                  {/* Delivery threshold warning */}
                  {deliveryFee > 0 && (
                    <span className="font-sans text-[9px] text-gold-600">
                      * Add ₹{(500 - subtotal).toLocaleString("en-IN")} more for FREE delivery.
                    </span>
                  )}

                  <div className="flex justify-between text-sm font-serif font-bold text-forest-green dark:text-primary-cream border-t border-forest-green/10 dark:border-gold-500/10 pt-3 mt-1">
                    <span>Total Amount</span>
                    <span className="text-forest-green dark:text-gold-500">₹{grandTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={onCheckoutToggle}
                    className="w-full bg-forest-green dark:bg-gold-500 hover:bg-forest-green/95 dark:hover:bg-gold-600 text-primary-cream dark:text-primary-dark py-4 text-xs font-sans tracking-[0.25em] font-bold uppercase rounded-sm flex items-center justify-center gap-2 transition-colors clickable"
                  >
                    Proceed to Checkout <ArrowRight size={12} />
                  </button>
                  <button
                    onClick={onClose}
                    className="font-sans text-[10px] tracking-[0.2em] uppercase text-forest-green/50 dark:text-text-muted hover:text-gold-500 transition-colors text-center pb-2 clickable"
                  >
                    Continue Browsing
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
