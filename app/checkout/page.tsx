"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight, ArrowLeft, Check, Ticket, CreditCard, ShoppingBag, Download, Home, ArrowLeftRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();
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

  // Initialize and reset order on page mount
  useEffect(() => {
    // Lock to light mode (Day theme)
    document.documentElement.classList.remove("dark");
    localStorage.setItem("ifood_theme", "light");
    
    setPlacedOrder(null);
    setCheckoutDetails((prev) => ({ ...prev, step: 1 }));
  }, [setPlacedOrder, setCheckoutDetails]);

  // If cart is empty and order is not placed yet, redirect to home
  useEffect(() => {
    if (cartItems.length === 0 && !placedOrder) {
      const timer = setTimeout(() => {
        router.push("/");
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [cartItems, placedOrder, router]);

  const handleNextStep = () => {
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
         T H A L I W A L A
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
Thaliwala Restaurant, Tajganj, Agra
Thank you for dining with Thaliwala.
========================================
    `;

    const blob = new Blob([receiptText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Thaliwala_Receipt_${placedOrder.orderId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleClose = () => {
    setPlacedOrder(null);
    setCheckoutDetails((prev) => ({ ...prev, step: 1 }));
    router.push("/");
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-primary-cream">
      {/* Navbar wrapper */}
      <Navbar
        onCartToggle={() => router.push("/")}
        isDark={false}
        onThemeToggle={() => {}}
      />

      {/* Main Content body */}
      <main className="flex-grow pt-32 pb-24 px-6 lg:px-16 max-w-7xl mx-auto w-full flex flex-col justify-center">
        {cartItems.length === 0 && !placedOrder ? (
          <div className="py-24 text-center flex flex-col items-center justify-center">
            <span className="text-4xl mb-4">🛒</span>
            <h2 className="font-serif text-2xl font-light text-primary-dark mb-2">Your Cart is Empty</h2>
            <p className="font-sans text-sm text-primary-dark/60 mb-6">Redirecting you to the home menu...</p>
            <button
              onClick={() => router.push("/")}
              className="bg-primary-dark text-primary-cream font-sans text-xs uppercase tracking-[0.2em] font-bold px-8 py-3.5 rounded-sm clickable"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="w-full">
            {/* Page Header */}
            <div className="text-left mb-12 border-b border-primary-dark/10 pb-6 flex justify-between items-end">
              <div>
                <span className="font-mono text-xs text-primary-dark/40 uppercase tracking-widest block mb-2">
                  06 / Checkout
                </span>
                <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-primary-dark uppercase">
                  {checkoutDetails.step === 3 ? "Order Confirmed" : "Thaliwala Checkout"}
                </h1>
              </div>
              {checkoutDetails.step !== 3 && (
                <button
                  onClick={handleClose}
                  className="font-sans text-[10px] sm:text-xs uppercase tracking-widest text-primary-dark/50 hover:text-gold-500 transition-colors flex items-center gap-1.5 clickable"
                >
                  <ArrowLeft size={12} /> Return To Menu
                </button>
              )}
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Left Column (Col 1-7): Checkout Stepped Form */}
              <div className="lg:col-span-7 bg-[#FDFCFB] border border-primary-dark/5 p-6 sm:p-10 rounded-sm shadow-xs">
                
                {checkoutDetails.step === 1 && (
                  <div className="flex flex-col gap-6 text-left animate-fade-in">
                    <div className="font-sans text-xs sm:text-sm tracking-widest text-gold-600 uppercase font-semibold border-b border-primary-dark/5 pb-3">
                      Step 1 of 2: Delivery & Allocation Details
                    </div>

                    {/* Delivery type toggles */}
                    <div className="grid grid-cols-2 gap-4 my-2">
                      <button
                        onClick={() => setCheckoutDetails({ ...checkoutDetails, deliveryType: "delivery" })}
                        className={`py-4 text-xs font-sans tracking-widest uppercase font-bold border rounded-sm transition-all clickable ${
                          checkoutDetails.deliveryType === "delivery"
                            ? "bg-primary-dark text-primary-cream border-primary-dark"
                            : "border-primary-dark/10 text-primary-dark/60 hover:border-primary-dark/30"
                        }`}
                      >
                        Home Delivery
                      </button>
                      <button
                        onClick={() => setCheckoutDetails({ ...checkoutDetails, deliveryType: "pickup" })}
                        className={`py-4 text-xs font-sans tracking-widest uppercase font-bold border rounded-sm transition-all clickable ${
                          checkoutDetails.deliveryType === "pickup"
                            ? "bg-primary-dark text-primary-cream border-primary-dark"
                            : "border-primary-dark/10 text-primary-dark/60 hover:border-primary-dark/30"
                        }`}
                      >
                        Self Pickup
                      </button>
                    </div>

                    {/* Name & Phone Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-xs tracking-widest uppercase text-primary-dark/60 font-bold">Contact Name</label>
                        <input
                          type="text"
                          required
                          value={checkoutDetails.name}
                          onChange={(e) => setCheckoutDetails({ ...checkoutDetails, name: e.target.value })}
                          placeholder="E.g., Aarav Sharma"
                          className="bg-primary-cream/40 border border-primary-dark/10 focus:border-primary-dark focus:outline-none p-3.5 text-sm text-primary-dark font-light rounded-sm"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-xs tracking-widest uppercase text-primary-dark/60 font-bold">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={checkoutDetails.phone}
                          onChange={(e) => setCheckoutDetails({ ...checkoutDetails, phone: e.target.value })}
                          placeholder="E.g., 98765 43210"
                          className="bg-primary-cream/40 border border-primary-dark/10 focus:border-primary-dark focus:outline-none p-3.5 text-sm text-primary-dark font-light rounded-sm"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-xs tracking-widest uppercase text-primary-dark/60 font-bold">Email Address</label>
                      <input
                        type="email"
                        required
                        value={checkoutDetails.email}
                        onChange={(e) => setCheckoutDetails({ ...checkoutDetails, email: e.target.value })}
                        placeholder="E.g., aarav@sharma.com"
                        className="bg-primary-cream/40 border border-primary-dark/10 focus:border-primary-dark focus:outline-none p-3.5 text-sm text-primary-dark font-light rounded-sm"
                      />
                    </div>

                    {/* Conditionally render address info */}
                    {checkoutDetails.deliveryType === "delivery" && (
                      <div className="flex flex-col gap-5 animate-fade-in border-t border-primary-dark/5 pt-5 mt-2">
                        <div className="flex flex-col gap-2">
                          <label className="font-sans text-xs tracking-widest uppercase text-primary-dark/60 font-bold">Delivery Address</label>
                          <textarea
                            rows={3}
                            required
                            value={checkoutDetails.address}
                            onChange={(e) => setCheckoutDetails({ ...checkoutDetails, address: e.target.value })}
                            placeholder="Street address, building name, flat number..."
                            className="bg-primary-cream/40 border border-primary-dark/10 focus:border-primary-dark focus:outline-none p-3.5 text-sm text-primary-dark font-light rounded-sm resize-none"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div className="flex flex-col gap-2">
                            <label className="font-sans text-xs tracking-widest uppercase text-primary-dark/60 font-bold">Pincode</label>
                            <input
                              type="text"
                              required
                              value={checkoutDetails.pincode}
                              onChange={(e) => setCheckoutDetails({ ...checkoutDetails, pincode: e.target.value })}
                              placeholder="E.g., 400001"
                              className="bg-primary-cream/40 border border-primary-dark/10 focus:border-primary-dark focus:outline-none p-3.5 text-sm text-primary-dark font-light rounded-sm"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="font-sans text-xs tracking-widest uppercase text-primary-dark/60 font-bold">Area Detection</label>
                            <div className="bg-primary-cream/20 border border-primary-dark/5 p-3.5 text-sm text-primary-dark/60 rounded-sm h-[52px] flex items-center select-none font-sans font-light">
                              {checkoutDetails.pincode.length >= 6 ? "📍 Tajganj, Agra (Detected)" : "Enter pin to detect..."}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Bottom CTA */}
                    <button
                      onClick={handleNextStep}
                      className="w-full bg-primary-dark text-primary-cream hover:bg-primary-dark/95 py-4 text-xs sm:text-sm font-sans tracking-[0.25em] font-bold uppercase rounded-sm flex items-center justify-center gap-2 mt-4 transition-colors clickable shadow-md"
                    >
                      Review Order Summary <ArrowRight size={14} />
                    </button>
                  </div>
                )}

                {checkoutDetails.step === 2 && (
                  <div className="flex flex-col gap-6 text-left animate-fade-in">
                    <div className="font-sans text-xs sm:text-sm tracking-widest text-gold-600 uppercase font-semibold border-b border-primary-dark/5 pb-3">
                      Step 2 of 2: Payment & Final Review
                    </div>

                    {/* Payment Methods */}
                    <div className="flex flex-col gap-3 my-2">
                      <label className="font-sans text-xs tracking-widest uppercase text-primary-dark/60 font-bold">Payment Method</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label
                          className={`flex items-center justify-between p-4 border rounded-sm cursor-pointer transition-all ${
                            checkoutDetails.paymentMethod === "cod"
                              ? "border-primary-dark bg-primary-dark/5 font-semibold"
                              : "border-primary-dark/10"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="pay-method"
                              checked={checkoutDetails.paymentMethod === "cod"}
                              onChange={() => setCheckoutDetails({ ...checkoutDetails, paymentMethod: "cod" })}
                              className="accent-primary-dark cursor-pointer w-4 h-4"
                            />
                            <span className="font-sans text-sm text-primary-dark">Cash on Delivery</span>
                          </div>
                        </label>

                        <label
                          className={`flex items-center justify-between p-4 border rounded-sm cursor-pointer transition-all ${
                            checkoutDetails.paymentMethod === "online"
                              ? "border-primary-dark bg-primary-dark/5 font-semibold"
                              : "border-primary-dark/10"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="pay-method"
                              checked={checkoutDetails.paymentMethod === "online"}
                              onChange={() => setCheckoutDetails({ ...checkoutDetails, paymentMethod: "online" })}
                              className="accent-primary-dark cursor-pointer w-4 h-4"
                            />
                            <span className="font-sans text-sm text-primary-dark flex items-center gap-1.5">
                              <CreditCard size={14} /> Online Payment
                            </span>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Final summary list for visual validation */}
                    <div className="border border-primary-dark/5 p-4 rounded-sm bg-primary-cream/10">
                      <h4 className="font-sans text-xs font-bold tracking-widest text-gold-600 uppercase mb-3">Recipient Details</h4>
                      <div className="font-sans text-sm text-primary-dark/80 flex flex-col gap-1.5">
                        <p><span className="font-bold text-primary-dark">Name:</span> {checkoutDetails.name}</p>
                        <p><span className="font-bold text-primary-dark">Phone:</span> {checkoutDetails.phone}</p>
                        <p><span className="font-bold text-primary-dark">Email:</span> {checkoutDetails.email}</p>
                        {checkoutDetails.deliveryType === "delivery" && (
                          <p><span className="font-bold text-primary-dark">Address:</span> {checkoutDetails.address} ({checkoutDetails.pincode})</p>
                        )}
                        <p><span className="font-bold text-primary-dark">Type:</span> {checkoutDetails.deliveryType === "pickup" ? "Self Pickup" : "Home Delivery"}</p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 items-center mt-4">
                      <button
                        onClick={handlePrevStep}
                        className="border border-primary-dark/20 hover:border-primary-dark text-primary-dark p-4.5 rounded-sm flex items-center justify-center clickable transition-colors"
                        aria-label="Back to previous step"
                      >
                        <ArrowLeft size={16} />
                      </button>
                      
                      <button
                        onClick={submitOrder}
                        className="flex-grow bg-primary-dark text-primary-cream hover:bg-primary-dark/95 py-4 text-xs sm:text-sm font-sans tracking-[0.25em] font-bold uppercase rounded-sm flex items-center justify-center gap-2 transition-colors clickable shadow-md"
                      >
                        Place Final Order · ₹{grandTotal.toLocaleString("en-IN")}
                      </button>
                    </div>
                  </div>
                )}

                {checkoutDetails.step === 3 && placedOrder && (
                  <div className="flex flex-col gap-6 text-center py-6 animate-fade-in items-center">
                    {/* Confetti Checkmark */}
                    <div className="w-24 h-24 flex items-center justify-center rounded-full border border-primary-dark/10 bg-primary-dark/5 relative">
                      <svg className="w-12 h-12 text-primary-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline
                          points="20 6 9 17 4 12"
                          className="animate-stroke-draw"
                          style={{ strokeDasharray: 30, strokeDashoffset: 30 }}
                        />
                      </svg>
                    </div>

                    <div className="text-center max-w-sm">
                      <span className="font-sans text-xs tracking-[0.25em] text-gold-600 uppercase font-semibold block mb-1">
                        Table Order Confirmed
                      </span>
                      <h3 className="font-serif text-3xl sm:text-4xl text-primary-dark mb-3 uppercase">
                        Thank You For Ordering
                      </h3>
                      <p className="font-sans text-sm text-primary-dark/60 leading-relaxed font-light">
                        Your table order has been allocated to our kitchen chefs. Estimated time: <span className="font-bold text-primary-dark">35 minutes</span>.
                      </p>
                    </div>

                    {/* Brief invoice info card */}
                    <div className="bg-primary-cream/30 border border-primary-dark/5 p-5 w-full rounded-sm text-left flex flex-col gap-3 font-sans text-sm text-primary-dark/70">
                      <div className="flex justify-between">
                        <span>Order Reference</span>
                        <span className="text-primary-dark font-bold">{placedOrder.orderId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery Address</span>
                        <span className="text-right max-w-[240px] truncate">{placedOrder.address}</span>
                      </div>
                      <div className="flex justify-between border-t border-primary-dark/5 pt-3 mt-1 font-serif text-sm font-semibold text-primary-dark">
                        <span>Amount Charged</span>
                        <span className="text-gold-600">₹{placedOrder.grandTotal.toLocaleString("en-IN")}</span>
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-col gap-3 w-full">
                      <button
                        onClick={handleDownloadReceipt}
                        className="w-full bg-primary-dark text-primary-cream hover:bg-primary-dark/95 py-4 text-xs sm:text-sm font-sans tracking-[0.2em] font-bold uppercase rounded-sm flex items-center justify-center gap-2 transition-all clickable shadow-md"
                      >
                        <Download size={14} /> Download Receipt
                      </button>
                      <button
                        onClick={handleClose}
                        className="w-full border border-primary-dark/20 hover:border-primary-dark text-primary-dark py-4 text-xs sm:text-sm font-sans tracking-[0.2em] uppercase rounded-sm transition-all clickable"
                      >
                        Back to Menu
                      </button>
                    </div>
                  </div>
                )}

              </div>

              {/* Right Column (Col 8-12): Order Summary Review details */}
              <div className="lg:col-span-5 bg-[#FDFCFB] border border-primary-dark/5 p-6 sm:p-8 rounded-sm shadow-xs text-left">
                <h3 className="font-serif text-xl sm:text-2xl text-primary-dark font-medium mb-6 border-b border-primary-dark/5 pb-3 uppercase">
                  Order Summary
                </h3>

                {checkoutDetails.step !== 3 && (
                  <>
                    {/* Coupon Input Form */}
                    <form onSubmit={handleApplyCoupon} className="flex gap-2 items-end mb-6">
                      <div className="flex-grow flex flex-col gap-2">
                        <label className="font-sans text-xs tracking-widest uppercase text-primary-dark/65 font-bold">Coupon Code</label>
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          placeholder="Enter Coupon (e.g. FIRST50)"
                          className="bg-primary-cream/40 border border-primary-dark/10 focus:border-primary-dark focus:outline-none p-3 text-sm text-primary-dark font-light rounded-sm"
                        />
                      </div>
                      <button
                        type="submit"
                        className="bg-primary-dark text-primary-cream px-5 py-3 text-xs font-sans tracking-widest font-bold uppercase rounded-sm h-[46px] flex items-center justify-center clickable hover:bg-primary-dark/90 transition-colors"
                      >
                        Apply
                      </button>
                    </form>

                    {couponSuccess && (
                      <div className="text-xs font-sans text-green-600 flex items-center gap-1.5 mb-6">
                        <Ticket size={12} /> Coupon FIRST50 Applied! 50% discount computed.
                      </div>
                    )}
                    {couponError && (
                      <div className="text-xs font-sans text-red-600 mb-6">
                        Invalid coupon code. Try entering "FIRST50".
                      </div>
                    )}
                  </>
                )}

                {/* Items Breakdown list */}
                <div className="border-b border-primary-dark/5 pb-4 mb-6 max-h-[300px] overflow-y-auto pr-1">
                  <h4 className="font-sans text-xs font-bold tracking-widest text-gold-600 uppercase mb-4">Dishes Ordered</h4>
                  <div className="flex flex-col gap-4">
                    {(checkoutDetails.step === 3 && placedOrder ? placedOrder.items : cartItems).map((item) => (
                      <div key={item.uniqueId} className="flex items-center gap-4 py-1 text-left font-sans">
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-primary-dark/5 bg-primary-cream/50 flex-shrink-0 relative">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow min-w-0">
                          <h4 className="font-serif text-sm text-primary-dark font-medium leading-tight truncate">
                            {item.name}
                          </h4>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-[10px] text-primary-dark/50 font-light uppercase tracking-wider">
                            <span>x{item.qty}</span>
                            {item.variant && (
                              <>
                                <span>•</span>
                                <span>{item.variant.name}</span>
                              </>
                            )}
                            {item.spiceLevel && (
                              <>
                                <span>•</span>
                                <span>Spice: {item.spiceLevel}</span>
                              </>
                            )}
                          </div>
                        </div>
                        <span className="font-serif text-sm font-semibold text-primary-dark flex-shrink-0">
                          ₹{((checkoutDetails.step === 3 && placedOrder ? item.unitPrice : item.itemTotal / item.qty) * item.qty).toLocaleString("en-IN")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Calculations */}
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between text-xs sm:text-sm font-sans text-primary-dark/60">
                    <span>Subtotal</span>
                    <span>₹{(checkoutDetails.step === 3 && placedOrder ? placedOrder.subtotal : subtotal).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm font-sans text-primary-dark/60">
                    <span>Taxes (5% GST)</span>
                    <span>₹{(checkoutDetails.step === 3 && placedOrder ? placedOrder.tax : tax).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm font-sans text-primary-dark/60">
                    <span>Delivery Fee</span>
                    <span>
                      {checkoutDetails.step === 3 && placedOrder 
                        ? (placedOrder.deliveryFee > 0 ? `₹${placedOrder.deliveryFee}` : "FREE")
                        : (deliveryFee > 0 ? `₹${deliveryFee}` : "FREE")}
                    </span>
                  </div>
                  {(checkoutDetails.step === 3 && placedOrder ? placedOrder.discount : discount) > 0 && (
                    <div className="flex justify-between text-xs sm:text-sm font-sans text-green-600 font-semibold">
                      <span>Coupon Discount</span>
                      <span>-₹{(checkoutDetails.step === 3 && placedOrder ? placedOrder.discount : discount).toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base sm:text-lg font-serif font-bold text-primary-dark border-t border-primary-dark/10 pt-4 mt-2">
                    <span>Grand Total</span>
                    <span className="text-gold-600">₹{(checkoutDetails.step === 3 && placedOrder ? placedOrder.grandTotal : grandTotal).toLocaleString("en-IN")}</span>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}
      </main>

      {/* Footer details */}
      <Footer />
    </div>
  );
}
