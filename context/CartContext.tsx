"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  uniqueId: string;
  id: string;
  name: string;
  image: string;
  qty: number;
  variant: { id: string; name: string; price: number } | null;
  addons: { id: string; name: string; price: number }[];
  spiceLevel: string | null;
  specialInstructions: string;
  unitPrice: number;
  itemTotal: number;
}

export interface CheckoutDetails {
  step: number;
  deliveryType: "delivery" | "pickup";
  name: string;
  phone: string;
  email: string;
  address: string;
  pincode: string;
  couponCode: string;
  paymentMethod: "cod" | "online";
}

export interface PlacedOrder {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  grandTotal: number;
  date: string;
  time: string;
  deliveryType: "delivery" | "pickup";
  address: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (
    dish: any,
    variant: any,
    addons: any[],
    spiceLevel: string | null,
    instructions: string,
    qty: number
  ) => void;
  updateCartItemQty: (uniqueId: string, delta: number) => void;
  removeCartItem: (uniqueId: string) => void;
  clearCart: () => void;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  grandTotal: number;
  totalCartItems: number;
  
  // Checkout flow state
  checkoutDetails: CheckoutDetails;
  setCheckoutDetails: React.Dispatch<React.SetStateAction<CheckoutDetails>>;
  placedOrder: PlacedOrder | null;
  setPlacedOrder: (order: PlacedOrder | null) => void;
  applyCoupon: (code: string) => boolean;
  submitOrder: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [checkoutDetails, setCheckoutDetails] = useState<CheckoutDetails>({
    step: 1,
    deliveryType: "delivery",
    name: "",
    phone: "",
    email: "",
    address: "",
    pincode: "",
    couponCode: "",
    paymentMethod: "cod",
  });
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);
  const [appliedDiscountRate, setAppliedDiscountRate] = useState(0); // e.g., 0.5 for 50%

  // Load cart on mount
  useEffect(() => {
    const saved = localStorage.getItem("ifood_cart");
    if (saved) {
      try {
        setCartItems(JSON.parse(saved));
      } catch (e) {
        console.error("Error loading cart", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save cart on change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("ifood_cart", JSON.stringify(cartItems));
    }
  }, [cartItems, isLoaded]);

  const addToCart = (
    dish: any,
    variant: any,
    addons: any[],
    spiceLevel: string | null,
    instructions: string,
    qty: number
  ) => {
    const base = dish.basePrice;
    const variantCost = variant ? variant.price : 0;
    const addonsCost = addons.reduce((acc, val) => acc + val.price, 0);
    const unitPrice = base + variantCost + addonsCost;

    const addonKeys = addons.map((a) => a.id).sort().join("|");
    const uniqueId = `${dish.id}-${variant ? variant.id : ""}-${addonKeys}-${spiceLevel || ""}-${instructions}`;

    const newItem: CartItem = {
      uniqueId,
      id: dish.id,
      name: dish.name,
      image: dish.image,
      qty,
      variant,
      addons,
      spiceLevel,
      specialInstructions: instructions,
      unitPrice,
      itemTotal: unitPrice * qty,
    };

    setCartItems((prev) => {
      const idx = prev.findIndex((item) => item.uniqueId === uniqueId);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].qty += qty;
        updated[idx].itemTotal = updated[idx].unitPrice * updated[idx].qty;
        return updated;
      }
      return [...prev, newItem];
    });
  };

  const updateCartItemQty = (uniqueId: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.uniqueId === uniqueId) {
            const nextQty = item.qty + delta;
            if (nextQty <= 0) return null;
            return {
              ...item,
              qty: nextQty,
              itemTotal: item.unitPrice * nextQty,
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const removeCartItem = (uniqueId: string) => {
    setCartItems((prev) => prev.filter((item) => item.uniqueId !== uniqueId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const applyCoupon = (code: string): boolean => {
    if (code.toUpperCase() === "FIRST50") {
      setAppliedDiscountRate(0.5); // 50% off
      setCheckoutDetails((prev) => ({ ...prev, couponCode: "FIRST50" }));
      return true;
    }
    return false;
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.itemTotal, 0);
  const tax = Math.round(subtotal * 0.05); // 5% GST
  
  // Free delivery above threshold (e.g. ₹499)
  const deliveryFee = checkoutDetails.deliveryType === "pickup" || subtotal === 0 || subtotal > 499 ? 0 : 60;
  
  // Calculate discount
  const discount = Math.round(subtotal * appliedDiscountRate);
  const grandTotal = Math.max(0, subtotal + tax + deliveryFee - discount);

  const totalCartItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const submitOrder = () => {
    if (cartItems.length === 0) return;
    const orderId = `TLW-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: PlacedOrder = {
      orderId,
      items: [...cartItems],
      subtotal,
      tax,
      deliveryFee,
      discount,
      grandTotal,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      deliveryType: checkoutDetails.deliveryType,
      address: checkoutDetails.deliveryType === "delivery" ? checkoutDetails.address : "Thaliwala Restaurant, Tajganj, Agra (Pickup)",
    };

    setPlacedOrder(newOrder);
    setCartItems([]);
    setAppliedDiscountRate(0); // Reset coupon rate for next order
    setCheckoutDetails((prev) => ({
      ...prev,
      step: 3, // Move to success step
    }));
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateCartItemQty,
        removeCartItem,
        clearCart,
        subtotal,
        tax,
        deliveryFee,
        discount,
        grandTotal,
        totalCartItems,
        
        checkoutDetails,
        setCheckoutDetails,
        placedOrder,
        setPlacedOrder,
        applyCoupon,
        submitOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
