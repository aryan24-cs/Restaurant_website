"use client";

import React, { useMemo } from "react";
import { useCart } from "@/context/CartContext";
import { MessageSquare } from "lucide-react";

export const FloatingWhatsApp: React.FC = () => {
  const { cartItems, grandTotal } = useCart();

  const whatsappLink = useMemo(() => {
    const phone = "919876543210"; // Sample restaurant whatsapp number
    
    if (cartItems.length === 0) {
      const basicMsg = encodeURIComponent("Hi iFood! I would like to check today's specials and request table bookings.");
      return `https://wa.me/${phone}?text=${basicMsg}`;
    }

    const itemsText = cartItems
      .map(
        (item) =>
          `• ${item.name} ${item.variant ? `(${item.variant.name})` : ""} x${item.qty}${
            item.addons.length > 0 ? ` [Addons: ${item.addons.map((a) => a.name).join(", ")}]` : ""
          }`
      )
      .join("\n");

    const message = `Hi iFood, I would like to place an order:
\n${itemsText}
\n*Total Amount*: ₹${grandTotal.toLocaleString("en-IN")}
\nThank you!`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }, [cartItems, grandTotal]);

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#20ba56] text-white p-4 rounded-full shadow-[0_10px_25px_rgba(37,211,102,0.3)] transition-all hover:scale-110 flex items-center justify-center cursor-pointer select-none clickable"
      aria-label="Order via WhatsApp"
    >
      <MessageSquare size={20} fill="currentColor" />
      {cartItems.length > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full font-sans animate-bounce">
          Order
        </span>
      )}
    </a>
  );
};
