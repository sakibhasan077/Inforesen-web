"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

const numberFormatter = new Intl.NumberFormat("en-IN");

export function AnimatedCounterValue({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { amount: 0.5, once: true });
  const shouldReduceMotion = useReducedMotion();
  const count = useMotionValue(value);
  const formattedCount = useTransform(count, (current) =>
    numberFormatter.format(Math.round(current)),
  );

  useEffect(() => {
    if (!isInView || shouldReduceMotion !== false) {
      return;
    }

    count.set(0);
    const controls = animate(count, value, {
      duration: 1.8,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [count, isInView, shouldReduceMotion, value]);

  return (
    <motion.span ref={ref} aria-label={numberFormatter.format(value)}>
      {formattedCount}
    </motion.span>
  );
}
