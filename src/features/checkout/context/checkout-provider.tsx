'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import type { CheckoutData } from '../model/types';

const initialData: CheckoutData = {
  customer: null,
  shipping: null,
  paymentMethod: null,
  cardData: null,
  cart: [],
  totals: { subtotal: 0, discount: 0, total: 0 },
};

type CheckoutContextType = {
  checkoutData: CheckoutData;
  /** Grava o pedido inteiro de uma vez (evita estados intermediários). */
  saveOrder: (data: CheckoutData) => void;
  resetCheckout: () => void;
};

const CheckoutContext = createContext<CheckoutContextType | undefined>(
  undefined,
);

export function CheckoutProvider({ children }: { children: React.ReactNode }) {
  const [checkoutData, setCheckoutData] = useState<CheckoutData>(initialData);

  const saveOrder = useCallback((data: CheckoutData) => {
    setCheckoutData(data);
  }, []);

  const resetCheckout = useCallback(() => {
    setCheckoutData(initialData);
  }, []);

  return (
    <CheckoutContext.Provider
      value={{ checkoutData, saveOrder, resetCheckout }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error('useCheckout deve ser usado dentro de CheckoutProvider');
  }
  return context;
}

/** Há um pedido em andamento (usado como guarda das páginas pós-checkout). */
export function hasOrder(data: CheckoutData) {
  return Boolean(data.customer) && data.cart.length > 0;
}
