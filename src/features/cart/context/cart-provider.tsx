'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { getProducts, type Product } from '@/features/catalog';
import { storage } from '@/shared/infrastructure/storage';
import { calculateTotals } from '../model/totals';
import type { CartItem, CartTotals } from '../model/types';

const STORAGE_KEY = 'cart';

/** Limite por item: protege contra valores adulterados no localStorage. */
const MAX_QUANTITY = 99;

function clampQuantity(value: number) {
  return Math.min(MAX_QUANTITY, Math.max(0, Math.floor(value)));
}

type StoredItem = { id: string; quantity: number };

/**
 * O navegador guarda só id e quantidade; preço, título e imagem vêm sempre do
 * catálogo atual. Evita preço desatualizado e itens de versões antigas.
 */
function rehydrate(stored: StoredItem[]): CartItem[] {
  if (!Array.isArray(stored)) return [];
  const products = getProducts();
  return stored.flatMap((item) => {
    const product = products.find((p) => p.id === item?.id);
    const quantity = clampQuantity(Number(item?.quantity));
    return product && quantity > 0 ? [{ ...product, quantity }] : [];
  });
}

type CartContextType = {
  cart: CartItem[];
  totals: CartTotals;
  /** false até o carrinho salvo ser lido do navegador. */
  isReady: boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCart(rehydrate(storage.get<StoredItem[]>(STORAGE_KEY) ?? []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      storage.set<StoredItem[]>(
        STORAGE_KEY,
        cart.map(({ id, quantity }) => ({ id, quantity })),
      );
    }
  }, [cart, hydrated]);

  function openCart() {
    setIsOpen(true);
  }

  function closeCart() {
    setIsOpen(false);
  }

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: clampQuantity(item.quantity + 1) }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    openCart();
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function updateQuantity(id: string, quantity: number) {
    const safeQuantity = clampQuantity(quantity);
    if (safeQuantity <= 0) {
      return removeFromCart(id);
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: safeQuantity } : item,
      ),
    );
  }

  function clearCart() {
    setCart([]);
    storage.remove(STORAGE_KEY);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        totals: calculateTotals(cart),
        isReady: hydrated,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart deve ser usado dentro de CartProvider');
  }
  return context;
}
