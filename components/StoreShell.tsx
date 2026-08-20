"use client";

import { useCallback, useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import Catalog from "./Catalog";
import CartDrawer from "./CartDrawer";
import CheckoutModal from "./CheckoutModal";
import MobileCartBar from "./MobileCartBar";

export default function StoreShell() {
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const closeCart = useCallback(() => setCartOpen(false), []);
  const closeCheckout = useCallback(() => setCheckoutOpen(false), []);

  const goToCheckout = useCallback(() => {
    setCartOpen(false);
    setCheckoutOpen(true);
  }, []);

  return (
    <>
      <Header onCartClick={() => setCartOpen(true)} />
      <main className="flex-1">
        <Hero />
        <Catalog />
      </main>

      <MobileCartBar onOpen={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={closeCart} onCheckout={goToCheckout} />
      {checkoutOpen && <CheckoutModal onClose={closeCheckout} />}
    </>
  );
}
