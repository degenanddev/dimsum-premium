import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMotionPrefs } from '../hooks/useMotionPrefs.js';
import { useCart } from './CartContext.jsx';

const FlyCartContext = createContext(null);

export function FlyCartProvider({ children }) {
  const { reduceMotion } = useMotionPrefs();
  const { bumpCartBadge } = useCart();
  const cartTargetRef = useRef(null);
  const [flies, setFlies] = useState([]);

  const registerCartTarget = useCallback((node) => {
    cartTargetRef.current = node;
  }, []);

  const flyToCart = useCallback(
    ({ fromRect, image }) => {
      if (reduceMotion || !fromRect) {
        bumpCartBadge();
        return;
      }
      const target = cartTargetRef.current?.getBoundingClientRect();
      if (!target) {
        bumpCartBadge();
        return;
      }
      const id = `${Date.now()}-${Math.random()}`;
      setFlies((prev) => [
        ...prev,
        {
          id,
          image,
          from: { x: fromRect.left + fromRect.width / 2, y: fromRect.top + fromRect.height / 2 },
          to: { x: target.left + target.width / 2, y: target.top + target.height / 2 },
        },
      ]);
    },
    [reduceMotion, bumpCartBadge],
  );

  const removeFly = useCallback(
    (id) => {
      setFlies((prev) => prev.filter((f) => f.id !== id));
      bumpCartBadge();
    },
    [bumpCartBadge],
  );

  return (
    <FlyCartContext.Provider value={{ flyToCart, registerCartTarget }}>
      {children}
      <AnimatePresence>
        {flies.map((fly) => (
          <motion.img
            key={fly.id}
            src={fly.image}
            alt=""
            aria-hidden
            initial={{
              position: 'fixed',
              left: fly.from.x,
              top: fly.from.y,
              width: 56,
              height: 56,
              x: '-50%',
              y: '-50%',
              opacity: 1,
              zIndex: 200,
            }}
            animate={{
              left: fly.to.x,
              top: fly.to.y,
              width: 24,
              height: 24,
              opacity: 0.85,
            }}
            exit={{ opacity: 0, scale: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => removeFly(fly.id)}
            className="pointer-events-none food-shadow object-contain"
          />
        ))}
      </AnimatePresence>
    </FlyCartContext.Provider>
  );
}

export function useFlyCart() {
  const ctx = useContext(FlyCartContext);
  if (!ctx) throw new Error('useFlyCart inside FlyCartProvider');
  return ctx;
}