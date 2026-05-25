/**
 * /lib/animations.ts
 * Custom animation hooks — CSS + Intersection Observer only.
 * No framer-motion, no GSAP.
 *
 * Import these hooks only from "use client" components.
 */

import { useEffect, useRef, useState, useCallback } from "react";

// ──────────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────────

export interface ScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export interface CounterAnimationOptions {
  duration?: number;
  easing?: (t: number) => number;
}

// ──────────────────────────────────────────────────────────────
// Easing helpers
// ──────────────────────────────────────────────────────────────

function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

// ──────────────────────────────────────────────────────────────
// useScrollAnimation
// Returns a ref and isVisible boolean.
// When the ref'd element enters the viewport the flag flips true.
// ──────────────────────────────────────────────────────────────

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(
  options: ScrollAnimationOptions = {}
): { ref: React.RefObject<T | null>; isVisible: boolean } {
  const { threshold = 0.1, rootMargin = "0px 0px -40px 0px", once = true } = options;

  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, isVisible };
}

// ──────────────────────────────────────────────────────────────
// useCounterAnimation
// Counts from 0 → target when the element scrolls into view.
// ──────────────────────────────────────────────────────────────

export function useCounterAnimation<T extends HTMLElement = HTMLSpanElement>(
  target: number,
  options: CounterAnimationOptions = {}
): { ref: React.RefObject<T | null>; count: number } {
  const { duration = 1500, easing = easeOut } = options;

  const ref = useRef<T | null>(null);
  const [count, setCount] = useState(0);
  const hasStarted = useRef(false);
  const startTimeRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);

  const animate = useCallback(
    (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easing(progress);
      setCount(Math.round(easedProgress * target));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    },
    [target, duration, easing]
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          frameRef.current = requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [animate]);

  return { ref, count };
}

// ──────────────────────────────────────────────────────────────
// staggerDelays
// Returns an array of delay ms values for staggered animations.
// ──────────────────────────────────────────────────────────────

export function staggerDelays(
  count: number,
  baseDelay = 0,
  step = 80
): number[] {
  return Array.from({ length: count }, (_, i) => baseDelay + i * step);
}
