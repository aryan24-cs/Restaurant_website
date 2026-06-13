"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { X, ArrowRight, ArrowLeft, Check, Ticket, CreditCard, ShoppingBag, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ isOpen, onClose }) => {
  const {
    cartItems,
    checkoutDetails,
    setCheckoutDetails,
    subtotal,
    tax,
    deliveryFee,
    discount,
    grandTotal,
    applyCoupon,
    submitOrder,
    placedOrder,
    setPlacedOrder,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState(false);
  const [couponSuccess, setCouponSuccess] = useState(false);

  if (!isOpen) return null;

  const handleNextStep = () => {
    // Basic validation for Step 1
    if (checkoutDetails.step === 1) {
      if (!checkoutDetails.name || !checkoutDetails.phone || !checkoutDetails.email) {
        alert("Please fill in all contact details.");
        return;
      }
      if (checkoutDetails.deliveryType === "delivery" && (!checkoutDetails.address || !checkoutDetails.pincode)) {
        alert("Please specify a delivery address and pin code.");
        return;
      }
    }

    setCheckoutDetails((prev) => ({ ...prev, step: prev.step + 1 }));
  };

  const handlePrevStep = () => {
    setCheckoutDetails((prev) => ({ ...prev, step: Math.max(1, prev.step - 1) }));
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(false);
    setCouponSuccess(false);

    const ok = applyCoupon(couponInput);
    if (ok) {
      setCouponSuccess(true);
    } else {
      setCouponError(true);
    }
  };

  const handleDownloadReceipt = () => {
    if (!placedOrder) return;

    const receiptText = `
========================================
             I F O O D
     Michelin-Starred Fine Dining
========================================
Order Reference ID: ${placedOrder.orderId}
Date: ${placedOrder.date}
Time: ${placedOrder.time}
Status: Confirmed / Payment Pending (${placedOrder.deliveryType === "pickup" ? "Self Pickup" : "Delivery"})

Delivery details:
Name: ${checkoutDetails.name}
Phone: ${checkoutDetails.phone}
Address: ${placedOrder.address}

Items Ordered:
${placedOrder.items.map(item => `
- ${item.name} ${item.variant ? `(${item.variant.name})` : ""}
  Quantity: ${item.qty}
  ${item.spiceLevel ? `Spice Level: ${item.spiceLevel}` : ""}
  ${item.addons.length > 0 ? `Addons: ${item.addons.map(a => `${a.name} (+₹${a.price})`).join(', ')}` : ""}
  ${item.specialInstructions ? `Special Requests: "${item.specialInstructions}"` : ""}
  Total: ₹${(item.unitPrice * item.qty).toLocaleString('en-IN')}
`).join('')}
----------------------------------------
Subtotal:    ₹${placedOrder.subtotal.toLocaleString('en-IN')}
Taxes (5%):  ₹${placedOrder.tax.toLocaleString('en-IN')}
Delivery:    ₹${placedOrder.deliveryFee.toLocaleString('en-IN')}
Discount:   -₹${placedOrder.discount.toLocaleString('en-IN')}
Grand Total: ₹${placedOrder.grandTotal.toLocaleString('en-IN')}

========================================
iFood Kitchen, Tajganj, Agra
Thank you for dining with iFood.
========================================
    `;

    const blob = new Blob([receiptText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `iFood_Receipt_${placedOrder.orderId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleClose = () => {
    // Reset placed order state and close checkout modal
    setPlacedOrder(null);
    setCheckoutDetails((prev) => ({ ...prev, step: 1 }));
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-primary-dark/85 backdrop-blur-sm"
        ></motion.div>

        {/* Checkout container */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-primary-cream dark:bg-surface-dark border border-forest-green/10 dark:border-gold-500/20 w-full max-w-xl max-h-[90vh] overflow-y-auto z-10 shadow-2xl rounded-sm p-6 sm:p-8"
        >
          {/* Header */}
          <div className="flex justify-between items-center border-b border-forest-green/10 dark:border-gold-500/10 pb-4 mb-6">
            <h3 className="font-serif text-xl sm:text-2xl text-forest-green dark:text-primary-cream font-medium">
              {checkoutDetails.step === 3 ? "Order Placed" : "Complete Checkout"}
            </h3>
            {checkoutDetails.step !== 3 && (
              <button
                onClick={handleClose}
                className="p-2 text-forest-green dark:text-primary-cream hover:text-gold-500 transition-colors flex items-center justify-center clickable"
              >
                <X size={20} />
              </button>
            )}
          </div>

          {/* Checkout Steps content */}
          {checkoutDetails.step === 1 && (
            <div className="flex flex-col gap-5 text-left animate-fade-in">
              <div className="font-sans text-[10px] tracking-widest text-gold-600 uppercase font-semibold">
                Step 1 of 2: Delivery & Allocation Details
              </div>

              {/* Delivery type toggles */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setCheckoutDetails({ ...checkoutDetails, deliveryType: "delivery" })}
                  className={`py-3 text-[10px] font-sans tracking-widest uppercase font-bold border rounded-sm transition-all clickable ${
                    checkoutDetails.deliveryType === "delivery"
                      ? "bg-forest-green dark:bg-gold-500 text-primary-cream dark:text-primary-dark border-forest-green dark:border-gold-500"
                      : "border-forest-green/10 dark:border-gold-500/10 text-forest-green/60 dark:text-text-muted"
                  }`}
                >
                  Home Delivery
                </button>
                <button
                  onClick={() => setCheckoutDetails({ ...checkoutDetails, deliveryType: "pickup" })}
                  className={`py-3 text-[10px] font-sans tracking-widest uppercase font-bold border rounded-sm transition-all clickable ${
                    checkoutDetails.deliveryType === "pickup"
                      ? "bg-forest-green dark:bg-gold-500 text-primary-cream dark:text-primary-dark border-forest-green dark:border-gold-500"
                      : "border-forest-green/10 dark:border-gold-500/10 text-forest-green/60 dark:text-text-muted"
                  }`}
                >
                  Self Pickup
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Contact Name</label>
                  <input
                    type="text"
                    required
                    value={checkoutDetails.name}
                    onChange={(e) => setCheckoutDetails({ ...checkoutDetails, name: e.target.value })}
                    placeholder="E.g., Aarav Sharma"
                    className="bg-primary-cream/50 dark:bg-primary-dark border border-forest-green/10 dark:border-gold-500/10 focus:border-forest-green focus:outline-none p-3 text-xs text-forest-green dark:text-primary-cream font-light rounded-sm"
                  />
                </div>
                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={checkoutDetails.phone}
                    onChange={(e) => setCheckoutDetails({ ...checkoutDetails, phone: e.target.value })}
                    placeholder="E.g., 98765 43210"
                    className="bg-primary-cream/50 dark:bg-primary-dark border border-forest-green/10 dark:border-gold-500/10 focus:border-forest-green focus:outline-none p-3 text-xs text-forest-green dark:text-primary-cream font-light rounded-sm"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Email Address</label>
                <input
                  type="email"
                  required
                  value={checkoutDetails.email}
                  onChange={(e) => setCheckoutDetails({ ...checkoutDetails, email: e.target.value })}
                  placeholder="E.g., aarav@sharma.com"
                  className="bg-primary-cream/50 dark:bg-primary-dark border border-forest-green/10 dark:border-gold-500/10 focus:border-forest-green focus:outline-none p-3 text-xs text-forest-green dark:text-primary-cream font-light rounded-sm"
                />
              </div>

              {/* Conditionally render address info */}
              {checkoutDetails.deliveryType === "delivery" && (
                <div className="flex flex-col gap-4 animate-fade-in">
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Delivery Address</label>
                    <textarea
                      rows={2}
                      required
                      value={checkoutDetails.address}
                      onChange={(e) => setCheckoutDetails({ ...checkoutDetails, address: e.target.value })}
                      placeholder="Street address, building name, flat number..."
                      className="bg-primary-cream/50 dark:bg-primary-dark border border-forest-green/10 dark:border-gold-500/10 focus:border-forest-green focus:outline-none p-3 text-xs text-forest-green dark:text-primary-cream font-light rounded-sm resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Pincode</label>
                      <input
                        type="text"
                        required
                        value={checkoutDetails.pincode}
                        onChange={(e) => setCheckoutDetails({ ...checkoutDetails, pincode: e.target.value })}
                        placeholder="E.g., 400001"
                        className="bg-primary-cream/50 dark:bg-primary-dark border border-forest-green/10 dark:border-gold-500/10 focus:border-forest-green focus:outline-none p-3 text-xs text-forest-green dark:text-primary-cream font-light rounded-sm"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Area Detection</label>
                      <div className="bg-primary-cream/20 dark:bg-primary-dark/40 border border-forest-green/5 dark:border-gold-500/5 p-3 text-xs text-forest-green/60 dark:text-text-muted rounded-sm h-[42px] flex items-center select-none font-sans font-light">
                        {checkoutDetails.pincode.length >= 6 ? "📍 Tajganj, Agra (Detected)" : "Enter pin to detect..."}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom CTA */}
              <button
                onClick={handleNextStep}
                className="w-full bg-forest-green dark:bg-gold-500 hover:bg-forest-green/95 dark:hover:bg-gold-600 text-primary-cream dark:text-primary-dark py-4 text-xs font-sans tracking-[0.25em] font-bold uppercase rounded-sm flex items-center justify-center gap-2 mt-4 transition-colors clickable"
              >
                Order Summary Review <ArrowRight size={12} />
              </button>
            </div>
          )}

          {/* Review Order Step */}
          {checkoutDetails.step === 2 && (
            <div className="flex flex-col gap-5 text-left animate-fade-in">
              <div className="font-sans text-[10px] tracking-widest text-gold-600 uppercase font-semibold">
                Step 2 of 2: Order Summary Review
              </div>

              {/* Simple Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2 items-end">
                <div className="flex-grow flex flex-col gap-2">
                  <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Coupon Code</label>
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter Coupon (e.g. FIRST50)"
                    className="bg-primary-cream/50 dark:bg-primary-dark border border-forest-green/10 dark:border-gold-500/10 focus:border-forest-green focus:outline-none p-3 text-xs text-forest-green dark:text-primary-cream font-light rounded-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-forest-green dark:bg-gold-500 text-primary-cream dark:text-primary-dark px-4 py-3 text-[10px] font-sans tracking-widest font-bold uppercase rounded-sm h-[42px] flex items-center justify-center clickable"
                >
                  Apply
                </button>
              </form>

              {couponSuccess && (
                <div className="text-[10px] font-sans text-green-500 flex items-center gap-1">
                  <Ticket size={10} /> Coupon FIRST50 Applied! 50% discount computed.
                </div>
              )}
              {couponError && (
                <div className="text-[10px] font-sans text-red-500">
                  Invalid coupon code. Try entering "FIRST50".
                </div>
              )}

              {/* Items Breakdown list */}
              <div className="border-y border-forest-green/10 dark:border-gold-500/15 py-3 max-h-[220px] overflow-y-auto">
                <h4 className="font-sans text-[9px] font-bold tracking-widest text-gold-500 uppercase mb-3">Order Breakdown</h4>
                {cartItems.map((item) => (
                  <div key={item.uniqueId} className="flex justify-between text-xs py-1.5 font-sans">
                    <span className="text-forest-green/80 dark:text-text-cream font-light">
                      {item.name} {item.variant ? `(${item.variant.name})` : ""} <span className="font-bold">x{item.qty}</span>
                    </span>
                    <span className="font-medium text-forest-green dark:text-gold-500">
                      ₹{item.itemTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>

              {/* Payment Methods */}
              <div className="flex flex-col gap-2.5">
                <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Payment Method</label>
                <div className="grid grid-cols-2 gap-4">
                  <label
                    className={`flex items-center justify-between p-3.5 border rounded-sm cursor-pointer ${
                      checkoutDetails.paymentMethod === "cod"
                        ? "border-forest-green dark:border-gold-500 bg-forest-green/5 dark:bg-gold-500/5 font-semibold"
                        : "border-forest-green/10 dark:border-gold-500/10"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="pay-method"
                        checked={checkoutDetails.paymentMethod === "cod"}
                        onChange={() => setCheckoutDetails({ ...checkoutDetails, paymentMethod: "cod" })}
                        className="accent-forest-green dark:accent-gold-500 cursor-pointer"
                      />
                      <span className="font-sans text-xs text-forest-green dark:text-primary-cream">Cash on Delivery</span>
                    </div>
                  </label>

                  <label
                    className={`flex items-center justify-between p-3.5 border rounded-sm cursor-pointer ${
                      checkoutDetails.paymentMethod === "online"
                        ? "border-forest-green dark:border-gold-500 bg-forest-green/5 dark:bg-gold-500/5 font-semibold"
                        : "border-forest-green/10 dark:border-gold-500/10"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="pay-method"
                        checked={checkoutDetails.paymentMethod === "online"}
                        onChange={() => setCheckoutDetails({ ...checkoutDetails, paymentMethod: "online" })}
                        className="accent-forest-green dark:accent-gold-500 cursor-pointer"
                      />
                      <span className="font-sans text-xs text-forest-green dark:text-primary-cream flex items-center gap-1.5">
                        <CreditCard size={12} /> Online Payment
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Price Calculations */}
              <div className="flex flex-col gap-2.5 pt-3">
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
                {discount > 0 && (
                  <div className="flex justify-between text-xs font-sans text-green-500 font-semibold">
                    <span>Coupon Discount</span>
                    <span>-₹{discount.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-serif font-bold text-forest-green dark:text-primary-cream border-t border-forest-green/10 dark:border-gold-500/10 pt-3 mt-1">
                  <span>Grand Total</span>
                  <span className="text-forest-green dark:text-gold-500">₹{grandTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 items-center mt-6">
                <button
                  onClick={handlePrevStep}
                  className="border border-forest-green/20 hover:border-forest-green dark:border-gold-500/20 dark:hover:border-gold-500 text-forest-green dark:text-gold-500 p-4 rounded-sm flex items-center justify-center clickable"
                  aria-label="Back to previous step"
                >
                  <ArrowLeft size={14} />
                </button>
                
                <button
                  onClick={submitOrder}
                  className="flex-grow bg-forest-green dark:bg-gold-500 hover:bg-forest-green/95 dark:hover:bg-gold-600 text-[#F5F3EF] dark:text-primary-dark py-4 text-xs font-sans tracking-[0.25em] font-bold uppercase rounded-sm flex items-center justify-center gap-2 shadow-lg transition-colors clickable"
                >
                  Place Order · ₹{grandTotal.toLocaleString("en-IN")}
                </button>
              </div>
            </div>
          )}

          {/* Confirmation Success Screen */}
          {checkoutDetails.step === 3 && placedOrder && (
            <div className="flex flex-col gap-6 text-center py-4 animate-fade-in">
              {/* Checkmark draw animation */}
              <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full border border-forest-green/20 dark:border-gold-500/20 bg-forest-green/5 dark:bg-gold-500/5 relative">
                <svg className="w-10 h-10 text-forest-green dark:text-gold-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline
                    points="20 6 9 17 4 12"
                    className="animate-stroke-draw"
                    style={{ strokeDasharray: 30, strokeDashoffset: 30 }}
                  />
                </svg>
              </div>

              <div>
                <span className="font-sans text-[9px] tracking-[0.25em] text-gold-600 uppercase font-semibold block mb-1">
                  Table Order Confirmed
                </span>
                <h3 className="font-serif text-2xl text-forest-green dark:text-primary-cream mb-2">
                  Thank You For Ordering
                </h3>
                <p className="font-sans text-xs text-forest-green/60 dark:text-text-muted max-w-sm mx-auto leading-relaxed">
                  Your table order has been allocated to our kitchen chefs. Estimated time: <span className="font-bold text-forest-green dark:text-gold-500">35 minutes</span>.
                </p>
              </div>

              {/* Brief invoice info card */}
              <div className="bg-primary-cream/50 dark:bg-primary-darker border border-forest-green/10 dark:border-gold-500/10 p-4 rounded-sm text-left flex flex-col gap-2 font-sans text-xs text-forest-green/70 dark:text-text-muted">
                <div className="flex justify-between">
                  <span>Order Reference</span>
                  <span className="text-forest-green dark:text-gold-500 font-bold">{placedOrder.orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Address</span>
                  <span className="text-right max-w-[200px] truncate">{placedOrder.address}</span>
                </div>
                <div className="flex justify-between border-t border-forest-green/5 dark:border-gold-500/5 pt-2 mt-1 font-serif text-xs font-semibold text-forest-green dark:text-text-cream">
                  <span>Amount Charged</span>
                  <span className="text-gold-500">₹{placedOrder.grandTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleDownloadReceipt}
                  className="w-full bg-forest-green dark:bg-gold-500 hover:bg-forest-green/95 dark:hover:bg-gold-600 text-[#F5F3EF] dark:text-primary-dark py-4 text-xs font-sans tracking-[0.2em] font-bold uppercase rounded-sm flex items-center justify-center gap-2 transition-colors clickable"
                >
                  <Download size={14} /> Download Receipt
                </button>
                <button
                  onClick={handleClose}
                  className="w-full border border-forest-green/30 dark:border-gold-500/30 hover:border-forest-green dark:hover:border-gold-500 text-forest-green dark:text-gold-500 py-3.5 text-xs font-sans tracking-[0.2em] uppercase rounded-sm transition-colors hover:bg-forest-green/5 dark:hover:bg-gold-500/5 clickable"
                >
                  Back to Menu
                </button>
              </div>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
