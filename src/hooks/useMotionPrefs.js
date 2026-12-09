import { useReducedMotion } from 'framer-motion';

export function useMotionPrefs() {
  const reduceMotion = useReducedMotion();
  return { reduceMotion: Boolean(reduceMotion) };
}