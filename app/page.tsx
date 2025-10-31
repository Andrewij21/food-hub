"use client";

import { useState, useCallback } from "react";
import type {
  CartItem,
  MenuItem,
  CheckoutFormData,
  OrderData,
  DeliveryStatus,
} from "@/lib/types";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import MenuCatalog from "@/components/menu-catalog";
import PromoSection from "@/components/promo-section";
import BestsellersSection from "@/components/bestsellers-section";
import Footer from "@/components/footer";
import ShoppingCart from "@/components/shopping-cart";
import CheckoutModal from "@/components/modals/checkout-modal";
import PaymentModal from "@/components/modals/payment-modal";
import DeliveryModal from "@/components/modals/delivery-modal";
import SuccessModal from "@/components/modals/success-modal";

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isDeliveryOpen, setIsDeliveryOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [deliveryStatus, setDeliveryStatus] =
    useState<DeliveryStatus>("preparing");

  const addToCart = useCallback((product: MenuItem) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback(
    (productId: number, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId);
      } else {
        setCartItems((prev) =>
          prev.map((item) =>
            item.id === productId ? { ...item, quantity } : item
          )
        );
      }
    },
    [removeFromCart]
  );

  const handleCheckout = useCallback(() => {
    if (cartItems.length === 0) {
      alert("Keranjang Anda kosong!");
      return;
    }
    setIsCheckoutOpen(true);
  }, [cartItems.length]);

  const handleCheckoutSubmit = useCallback(
    (data: CheckoutFormData) => {
      const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const newOrderData: OrderData = {
        ...data,
        items: cartItems,
        subtotal: total,
        shippingCost: 15000,
        total: total + 15000,
        orderNumber: `ORD${Math.floor(Math.random() * 1000000)}`,
        timestamp: new Date(),
      };
      setOrderData(newOrderData);
      setIsCheckoutOpen(false);
      setIsPaymentOpen(true);
    },
    [cartItems]
  );

  const handlePaymentSuccess = useCallback(() => {
    setIsPaymentOpen(false);
    setIsDeliveryOpen(true);
  }, []);

  const handleDeliveryComplete = useCallback(() => {
    setDeliveryStatus("completed");
    setIsDeliveryOpen(false);
    setIsSuccessOpen(true);
    setCartItems([]);
  }, []);

  const handleSuccessClose = () => {
    setIsSuccessOpen(false);
    setIsCartOpen(false); // <-- INI KUNCINYA
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartCount={cartItems.length}
        onCartClick={() => setIsCartOpen(!isCartOpen)}
      />

      {isCartOpen && (
        <ShoppingCart
          items={cartItems}
          onRemove={removeFromCart}
          onQuantityChange={updateQuantity}
          onCheckout={handleCheckout}
          onClose={() => setIsCartOpen(false)}
        />
      )}

      <main>
        <HeroSection />
        <PromoSection />
        <BestsellersSection onAddToCart={addToCart} />
        <MenuCatalog onAddToCart={addToCart} />
      </main>

      <Footer />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onSubmit={handleCheckoutSubmit}
        items={cartItems}
      />

      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onSuccess={handlePaymentSuccess}
        total={cartItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        )}
      />

      <DeliveryModal
        isOpen={isDeliveryOpen}
        onComplete={handleDeliveryComplete}
        orderData={orderData}
      />

      <SuccessModal
        isOpen={isSuccessOpen}
        onClose={handleSuccessClose} // <-- Gunakan fungsi baru
        orderData={orderData}
      />
    </div>
  );
}
