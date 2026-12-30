"use client";

import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium tracking-[0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg:last-child]:translate-x-0.5",
  {
    variants: {
      variant: {
        /* Gold: the one call to action */
        primary: "btn-shine bg-gradient-to-b from-sunrise-300 to-sunrise-400 text-ocean-950 shadow-[0_12px_30px_-10px_rgba(235,184,67,0.8)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(235,184,67,0.95)]",
        /* Navy: secondary actions on light backgrounds */
        ocean: "bg-gradient-to-r from-ocean-950 to-royal-600 text-white shadow-[0_12px_30px_-12px_rgba(28,67,180,0.7)] hover:-translate-y-0.5",
        /* Hairline outline on dark backgrounds */
        glass: "border border-white/35 text-white hover:border-white hover:bg-white/10",
        outline: "border border-ocean-200 bg-white text-ocean-900 hover:border-ocean-900",
        ghost: "text-ocean-900 hover:bg-ocean-50",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-[15px]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type CommonProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  children: React.ReactNode;
  /** Kept for compatibility; the refined design has no glow. */
  glow?: boolean;
};

export function Button({
  className,
  variant,
  size,
  children,
  glow: _glow,
  ...props
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  className,
  variant,
  size,
  children,
  glow: _glow,
  href,
  ...props
}: CommonProps & { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const cls = cn(buttonVariants({ variant, size }), className);
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...props}>
      {children}
    </Link>
  );
}

export { buttonVariants };
