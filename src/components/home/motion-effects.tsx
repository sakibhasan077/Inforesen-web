"use client";

import type { ReactNode } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";

const revealTransition = { duration: 0.55, ease: [0.22, 1, 0.36, 1] } as const;

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...revealTransition, delay: reduceMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className,
  delayChildren = 0.04,
  stagger = 0.08,
}: {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
  stagger?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: reduceMotion ? 0 : stagger,
            delayChildren: reduceMotion ? 0 : delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={revealTransition}
    >
      {children}
    </motion.div>
  );
}

export function Float({
  children,
  className,
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
      className={className}
      style={style}
      transition={
        reduceMotion
          ? undefined
          : { duration: 6, delay, ease: "easeInOut", repeat: Infinity }
      }
    >
      {children}
    </motion.div>
  );
}

export function SlowRotate({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      animate={reduceMotion ? undefined : { rotate: 360 }}
      className={className}
      style={{ transformOrigin: "50% 50%" }}
      transition={
        reduceMotion
          ? undefined
          : { duration: 180, ease: "linear", repeat: Infinity }
      }
    >
      {children}
    </motion.div>
  );
}

export function Pulse({
  children,
  className,
  minOpacity = 0.72,
}: {
  children: ReactNode;
  className?: string;
  minOpacity?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      animate={reduceMotion ? undefined : { opacity: [minOpacity, 1, minOpacity] }}
      className={className}
      transition={
        reduceMotion
          ? undefined
          : { duration: 5, ease: "easeInOut", repeat: Infinity }
      }
    >
      {children}
    </motion.div>
  );
}

export function DrawLine({ className }: { className: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={className}
      initial={reduceMotion ? false : { scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{ transformOrigin: "top" }}
    />
  );
}
