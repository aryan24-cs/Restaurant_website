"use client";

import React, { useState } from "react";
import { Calendar, Clock, Users, Check, MapPin, Printer } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const TIME_SLOTS = [
  { label: "12:30 PM", value: "12:30" },
  { label: "01:30 PM", value: "13:30" },
  { label: "06:30 PM", value: "18:30" },
  { label: "07:30 PM", value: "19:30" },
  { label: "08:30 PM", value: "20:30" },
  { label: "09:30 PM", value: "21:30" }
];

const GUEST_OPTIONS = ["1", "2", "3", "4", "5", "6", "8+"];

export const Reservation: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    requests: ""
  });
  const [selectedTime, setSelectedTime] = useState<string>("19:30");
  const [selectedGuests, setSelectedGuests] = useState<string>("2");
  const [success, setSuccess] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate an authentic reservation code
    const code = "MSN-" + Math.floor(100000 + Math.random() * 900000);
    setTicketId(code);
    setSuccess(true);
  };

  const handleReset = () => {
    setSuccess(false);
    setForm({
      name: "",
      email: "",
      phone: "",
      date: "",
      requests: ""
    });
    setSelectedTime("19:30");
    setSelectedGuests("2");
    setTicketId("");
  };

  return (
    <section
      id="reservations"
      className="py-24 lg:py-32 bg-primary-cream dark:bg-primary-dark transition-colors duration-300 border-t border-forest-green/5 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Info Side (Left Column) */}
          <div className="lg:col-span-4 text-left lg:sticky lg:top-32">
            <div className="font-mono text-xs text-forest-green/40 dark:text-gold-500/40 mb-4 tracking-wider">
              06 / Reservations
            </div>
            <h2 className="font-serif text-[34px] sm:text-5xl lg:text-[60px] tracking-tight leading-[1.1] text-forest-green dark:text-primary-cream font-light mb-8 uppercase">
              RESERVE <br />
              YOUR TABLE
            </h2>
            <p className="font-sans text-xs sm:text-sm text-forest-green/60 dark:text-text-muted leading-relaxed font-light mb-8 max-w-sm">
              We recommend reserving table placements 14 days in advance to ensure allocation matches the micro-seasonal menu selections. Walk-ins are accommodated based on hall availability.
            </p>

            <div className="flex flex-col gap-6 border-t border-forest-green/10 dark:border-gold-500/10 pt-8 font-sans text-xs text-forest-green/70 dark:text-text-muted">
              <div>
                <span className="font-bold text-forest-green dark:text-gold-500 block mb-1 uppercase tracking-wider">Location</span>
                📍 Near Taj Mahal, Tajganj, Agra, UP 282001
              </div>
              <div>
                <span className="font-bold text-forest-green dark:text-gold-500 block mb-1 uppercase tracking-wider">Inquiries</span>
                📞 Phone: +91 562 255-0199<br />
                ✉️ Email: reservations@thaliwala-agra.com
              </div>
              <div>
                <span className="font-bold text-forest-green dark:text-gold-500 block mb-1 uppercase tracking-wider">Kitchen Hours</span>
                Tue - Sun: 12:00 - 15:00 · 18:30 - 23:30
              </div>
            </div>
          </div>

          {/* Form Side (Right Column) */}
          <div className="lg:col-span-8 bg-[#FDFCFB] dark:bg-surface-dark border border-forest-green/10 dark:border-gold-500/10 p-6 sm:p-10 relative rounded-sm shadow-md overflow-hidden">
            
            <AnimatePresence mode="wait">
              {!success ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-8 text-left"
                >
                  {/* Step 1: Date, Time & Guests */}
                  <div>
                    <h3 className="font-sans text-xs font-bold tracking-widest text-forest-green dark:text-gold-500 uppercase mb-4 flex items-center gap-1.5">
                      <Calendar size={12} /> 1. Set Schedule & Party size
                    </h3>
                    
                    <div className="flex flex-col gap-6">
                      {/* Date Picker */}
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Reservation Date</label>
                        <input
                          type="date"
                          required
                          value={form.date}
                          onChange={(e) => setForm({ ...form, date: e.target.value })}
                          className="bg-primary-cream/40 dark:bg-primary-dark border border-forest-green/10 dark:border-gold-500/10 focus:border-gold-500 focus:ring-1 focus:ring-gold-500/25 focus:outline-none p-3.5 text-xs text-forest-green dark:text-primary-cream font-light rounded-sm w-full"
                        />
                      </div>

                      {/* Guest Count Capsules */}
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold flex items-center gap-1">
                          <Users size={10} /> Number of Guests
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {GUEST_OPTIONS.map((g) => (
                            <button
                              key={g}
                              type="button"
                              onClick={() => setSelectedGuests(g)}
                              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-sm border font-sans text-xs font-semibold tracking-wider flex items-center justify-center transition-all duration-200 clickable ${
                                selectedGuests === g
                                  ? "bg-forest-green dark:bg-gold-500 text-primary-cream dark:text-primary-dark border-forest-green dark:border-gold-500 shadow-sm"
                                  : "border-forest-green/10 dark:border-gold-500/10 hover:border-forest-green/30 text-forest-green/75 dark:text-text-muted"
                              }`}
                            >
                              {g}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Time Slot Capsules */}
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold flex items-center gap-1">
                          <Clock size={10} /> Select Sitting Time
                        </label>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {TIME_SLOTS.map((t) => (
                            <button
                              key={t.value}
                              type="button"
                              onClick={() => setSelectedTime(t.value)}
                              className={`py-3 text-[10px] font-sans tracking-widest uppercase font-semibold border rounded-sm transition-all duration-200 clickable ${
                                selectedTime === t.value
                                  ? "bg-forest-green dark:bg-gold-500 text-primary-cream dark:text-primary-dark border-forest-green dark:border-gold-500 shadow-sm"
                                  : "border-forest-green/10 dark:border-gold-500/10 hover:border-forest-green/30 text-forest-green/60 dark:text-text-muted"
                              }`}
                            >
                              {t.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Patron Details */}
                  <div className="border-t border-forest-green/10 dark:border-gold-500/10 pt-6">
                    <h3 className="font-sans text-xs font-bold tracking-widest text-forest-green dark:text-gold-500 uppercase mb-4">
                      2. Patron Details
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Contact Name</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="E.g., Aarav Sharma"
                          className="bg-primary-cream/40 dark:bg-primary-dark border border-forest-green/10 dark:border-gold-500/10 focus:border-gold-500 focus:ring-1 focus:ring-gold-500/25 focus:outline-none p-3.5 text-xs text-forest-green dark:text-primary-cream font-light rounded-sm"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="bg-primary-cream/40 dark:bg-primary-dark border border-forest-green/10 dark:border-gold-500/10 focus:border-gold-500 focus:ring-1 focus:ring-gold-500/25 focus:outline-none p-3.5 text-xs text-forest-green dark:text-primary-cream font-light rounded-sm"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-6 mt-6">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Email Address</label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="E.g., aarav@sharma.com"
                          className="bg-primary-cream/40 dark:bg-primary-dark border border-forest-green/10 dark:border-gold-500/10 focus:border-gold-500 focus:ring-1 focus:ring-gold-500/25 focus:outline-none p-3.5 text-xs text-forest-green dark:text-primary-cream font-light rounded-sm"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 mt-6">
                      <label className="font-sans text-[9px] tracking-widest uppercase text-forest-green/60 dark:text-text-muted font-bold">Special Requests</label>
                      <textarea
                        rows={2}
                        value={form.requests}
                        onChange={(e) => setForm({ ...form, requests: e.target.value })}
                        placeholder="E.g., Anniversary celebrations, allergies, request corner table..."
                        className="bg-primary-cream/40 dark:bg-primary-dark border border-forest-green/10 dark:border-gold-500/10 focus:border-gold-500 focus:ring-1 focus:ring-gold-500/25 focus:outline-none p-3.5 text-xs text-forest-green dark:text-primary-cream font-light rounded-sm resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="bg-forest-green dark:bg-gold-500 hover:bg-forest-green/95 dark:hover:bg-gold-600 text-[#F5F3EF] dark:text-primary-dark py-4 text-xs font-sans tracking-[0.25em] font-bold uppercase rounded-sm transition-all duration-300 shadow-md shadow-forest-green/15 clickable"
                  >
                    Submit Reservation Request
                  </button>
                </motion.form>
              ) : (
                /* Success Receipt Screen */
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-6 flex flex-col items-center justify-center text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-forest-green/5 border border-forest-green flex items-center justify-center text-forest-green mb-6 select-none animate-pulse">
                    <Check size={28} />
                  </div>
                  
                  <h3 className="font-serif text-2xl sm:text-3xl text-forest-green uppercase font-light mb-2">
                    Request Received
                  </h3>
                  
                  <p className="font-sans text-xs text-forest-green/60 leading-relaxed font-light mb-8 max-w-md">
                    Thank you. We have recorded your table booking request. Our host will confirm your seating assignment via email/SMS shortly.
                  </p>

                  {/* Editorial Ticket Receipt */}
                  <div className="w-full max-w-md bg-primary-cream/50 border border-forest-green/10 p-6 sm:p-8 rounded-sm text-left relative shadow-xs select-none">
                    
                    {/* Ticket Jagged Edges Mock */}
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-linear-to-r from-transparent to-transparent flex gap-1.5 justify-center overflow-hidden -translate-y-1/2">
                      {Array(20).fill(0).map((_, i) => (
                        <div key={i} className="w-2 h-2 rounded-full bg-[#FDFCFB] flex-shrink-0"></div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center border-b border-forest-green/10 pb-4 mb-6">
                      <div>
                        <span className="font-sans text-[8px] tracking-widest text-forest-green/50 uppercase block">Reservation Code</span>
                        <span className="font-mono text-sm text-gold-600 font-bold">{ticketId}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-sans text-[8px] tracking-widest text-forest-green/50 uppercase block">Status</span>
                        <span className="font-mono text-[9px] tracking-widest uppercase font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-sm">PENDING HOST</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-y-4 gap-x-6 font-sans text-xs text-forest-green">
                      <div>
                        <span className="font-sans text-[8px] tracking-widest text-forest-green/50 uppercase block mb-0.5">Patron Name</span>
                        <span className="font-serif text-sm font-semibold">{form.name}</span>
                      </div>
                      <div>
                        <span className="font-sans text-[8px] tracking-widest text-forest-green/50 uppercase block mb-0.5">Contact Phone</span>
                        <span className="font-medium">{form.phone}</span>
                      </div>
                      <div>
                        <span className="font-sans text-[8px] tracking-widest text-forest-green/50 uppercase block mb-0.5">Schedule Set</span>
                        <span className="font-medium">{(form.date) || "To be confirmed"} · {selectedTime} PM</span>
                      </div>
                      <div>
                        <span className="font-sans text-[8px] tracking-widest text-forest-green/50 uppercase block mb-0.5">Covers Reserved</span>
                        <span className="font-serif text-sm font-semibold">{selectedGuests} Guests</span>
                      </div>
                    </div>

                    {form.requests && (
                      <div className="mt-6 border-t border-forest-green/10 pt-4">
                        <span className="font-sans text-[8px] tracking-widest text-forest-green/50 uppercase block mb-1">Kitchen Notes</span>
                        <p className="text-[10px] text-forest-green/70 italic font-light">"{form.requests}"</p>
                      </div>
                    )}

                  </div>

                  <div className="flex gap-4 mt-8">
                    <button
                      onClick={() => window.print()}
                      className="px-6 py-3 border border-forest-green/10 text-forest-green/60 hover:text-forest-green hover:border-forest-green/30 text-[10px] font-sans tracking-widest uppercase rounded-sm flex items-center gap-1.5 transition-all clickable"
                    >
                      <Printer size={12} /> Print Stub
                    </button>
                    <button
                      onClick={handleReset}
                      className="px-6 py-3 bg-forest-green text-primary-cream hover:bg-forest-green/95 text-[10px] font-sans tracking-widest uppercase rounded-sm transition-all clickable"
                    >
                      Book Another Table
                    </button>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
