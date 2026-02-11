"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = HTMLMotionProps<"button"> & {
  variant?: ButtonVariant;
  hoverScale?: number | null;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#db5a7c] text-white shadow-[0_0_20px_-5px_rgba(219,90,124,0.4)] hover:bg-[#c94a6b] hover:shadow-[0_0_30px_-5px_rgba(219,90,124,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-rose-500",
  secondary:
    "glass-panel border border-rose-900/10 text-rose-900 hover:border-rose-900/30 hover:bg-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-rose-900/50",
  ghost:
    "bg-transparent text-rose-900/50 hover:text-rose-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-rose-900/20",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-full px-8 py-3 text-base font-medium tracking-wider transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", type, hoverScale = 1.03, ...props }, ref) => {
    const whileHover = hoverScale == null ? undefined : { scale: hoverScale };
    const whileTap = hoverScale == null ? undefined : { scale: 0.98 };

    return (
      <motion.button
        ref={ref}
        type={type ?? "button"}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        whileHover={whileHover}
        whileTap={whileTap}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
