import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { computeCartSubtotal } from '../../lib/pricing.js';
import { getMenuItemById, BOX_SIZES } from '../config/menu.js';

const STORAGE_KEY = 'dimsum-premium-cart';

const CartContext = createContext(null);

function lineKey(menuItemId, boxSizeId) {
  return `${menuItemId}:${boxSizeId}`;
}

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState(() => loadCart());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [badgeBump, setBadgeBump] = useState(0);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);

  const addItem = useCallback((menuItemId, boxSizeId, quantity = 1) => {
    const item = getMenuItemById(menuItemId);
    if (!item || !BOX_SIZES.some((b) => b.id === boxSizeId)) return;
    const q = Math.max(1, Math.min(99, quantity));
    setLines((prev) => {
      const key = lineKey(menuItemId, boxSizeId);
      const idx = prev.findIndex((l) => lineKey(l.menuItemId, l.boxSizeId) === key);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: Math.min(99, next[idx].quantity + q) };
        return next;
      }
      return [...prev, { menuItemId, boxSizeId, quantity: q }];
    });
    setDrawerOpen(true);
  }, []);

  const setQuantity = useCallback((menuItemId, boxSizeId, quantity) => {
    const q = Number(quantity);
    if (!Number.isFinite(q) || q < 1) {
      setLines((prev) =>
        prev.filter((l) => !(l.menuItemId === menuItemId && l.boxSizeId === boxSizeId)),
      );
      return;
    }
    setLines((prev) =>
      prev.map((l) =>
        l.menuItemId === menuItemId && l.boxSizeId === boxSizeId
          ? { ...l, quantity: Math.min(99, Math.floor(q)) }
          : l,
      ),
    );
  }, []);

  const removeLine = useCallback((menuItemId, boxSizeId) => {
    setLines((prev) =>
      prev.filter((l) => !(l.menuItemId === menuItemId && l.boxSizeId === boxSizeId)),
    );
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const bumpCartBadge = useCallback(() => {
    setBadgeBump((n) => n + 1);
  }, []);

  const itemCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines],
  );

  const subtotal = useMemo(() => computeCartSubtotal(lines), [lines]);

  const enrichedLines = useMemo(
    () =>
      lines
        .map((l) => {
          const item = getMenuItemById(l.menuItemId);
          const box = BOX_SIZES.find((b) => b.id === l.boxSizeId);
          const unit = item?.prices?.[l.boxSizeId];
          if (!item || !box || typeof unit !== 'number') return null;
          return {
            ...l,
            name: item.name,
            boxLabel: box.label,
            unitPrice: unit,
            lineTotal: unit * l.quantity,
          };
        })
        .filter(Boolean),
    [lines],
  );

  const value = useMemo(
    () => ({
      lines,
      enrichedLines,
      itemCount,
      subtotal,
      drawerOpen,
      setDrawerOpen,
      badgeBump,
      bumpCartBadge,
      addItem,
      setQuantity,
      removeLine,
      clearCart,
    }),
    [
      lines,
      enrichedLines,
      itemCount,
      subtotal,
      drawerOpen,
      badgeBump,
      bumpCartBadge,
      addItem,
      setQuantity,
      removeLine,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart harus di dalam CartProvider');
  return ctx;
}