"use client";

import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-semibold transition-[background-color,box-shadow,color] duration-300 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-sunrise-500 to-sunrise-600 text-white shadow-[0_10px_30px_-10px_rgba(249,132,26,0.8)] hover:shadow-[0_14px_40px_-8px_rgba(249,132,26,0.9)]",
        ocean:
          "bg-ocean-800 text-white shadow-[0_10px_30px_-12px_rgba(19,59,124,0.8)] hover:bg-ocean-700",
        glass: "glass text-ocean-900 hover:bg-white/80",
        outline: "border border-ocean-200 bg-white text-ocean-800 hover:border-ocean-400 hover:bg-ocean-50",
        ghost: "text-ocean-800 hover:bg-ocean-50",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Ripple = { id: number; x: number; y: number; size: number };

function useRipple() {
  const [ripples, setRipples] = React.useState<Ripple[]>([]);
  const add = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const r = { id: Date.now() + Math.random(), x: e.clientX - rect.left - size / 2, y: e.clientY - rect.top - size / 2, size };
    setRipples((prev) => [...prev, r]);
    window.setTimeout(() => setRipples((prev) => prev.filter((p) => p.id !== r.id)), 650);
  };
  const layer = (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            className="absolute rounded-full bg-white/40"
            style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </span>
  );
  return { add, layer };
}

type CommonProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  children: React.ReactNode;
  glow?: boolean;
};

const MotionLink = motion.create(Link);

export function Button({
  className,
  variant,
  size,
  children,
  glow,
  ...props
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { add, layer } = useRipple();
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      onPointerDown={add}
      className={cn(buttonVariants({ variant, size }), className)}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {glow && <Shine />}
      {layer}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

export function ButtonLink({
  className,
  variant,
  size,
  children,
  glow,
  href,
  ...props
}: CommonProps & { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const { add, layer } = useRipple();
  const external = /^(https?:|tel:|mailto:)/.test(href);
  const inner = (
    <>
      {glow && <Shine />}
      {layer}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );
  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.96 },
    transition: { type: "spring" as const, stiffness: 400, damping: 22 },
    onPointerDown: add,
    className: cn(buttonVariants({ variant, size }), className),
  };
  if (external) {
    return (
      <motion.a
        href={href}
        {...motionProps}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(props as React.ComponentProps<typeof motion.a>)}
      >
        {inner}
      </motion.a>
    );
  }
  return (
    <MotionLink href={href} {...motionProps} {...(props as object)}>
      {inner}
    </MotionLink>
  );
}

function Shine() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
      <span className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/45 to-transparent" />
    </span>
  );
}

export { buttonVariants };
