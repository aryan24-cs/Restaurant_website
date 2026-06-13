import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "Thaliwala Restaurant | Pure Vegetarian Restaurant — Tajganj, Agra",
  description: "Experience authentic pure vegetarian cuisine in Agra. Handcrafted paneer, tandoori delights, aromatic biryanis, and traditional Agra sweets — crafted with love near the Taj Mahal.",
  keywords: "Thaliwala Restaurant, Thaliwala, Agra restaurant, pure veg, Tajganj, vegetarian food, paneer, tandoori, biryani, Agra sweets, petha, Indian food, food ordering",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth" suppressHydrationWarning>
      <body className="min-h-full bg-primary-cream text-primary-dark transition-colors duration-300 flex flex-col font-sans">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
