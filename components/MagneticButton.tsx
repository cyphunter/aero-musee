"use client";

import {
  type ReactNode,
  type MouseEvent,
  useRef,
} from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
};

type LinkProps = BaseProps & {
  href: string;
  external?: boolean;
  type?: never;
  onClick?: never;
};

type ButtonProps = BaseProps & {
  href?: never;
  external?: never;
  type?: "button" | "submit";
  onClick?: () => void;
};

type Props = LinkProps | ButtonProps;

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-sky-deep text-ivory hover:bg-copper border border-sky-deep hover:border-copper",
  secondary:
    "bg-copper text-ivory hover:bg-copper-soft border border-copper hover:border-copper-soft",
  ghost:
    "bg-transparent text-sky-deep hover:bg-sky-deep hover:text-ivory border border-sky-deep/15 hover:border-sky-deep",
  outline:
    "bg-transparent text-ivory border border-ivory/30 hover:bg-ivory hover:text-sky-deep",
};

const MotionLink = motion.create(Link);

export function MagneticButton(props: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  const handleMouseMove = (
    e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
  ) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0, 0)";
  };

  const baseClasses = cn(
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium uppercase tracking-[0.15em] transition-colors duration-300 will-change-transform",
    variantClasses[props.variant ?? "primary"],
    props.className,
  );

  const motionStyle = {
    transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
  };

  const content = (
    <>
      <span className="relative z-10">{props.children}</span>
      {props.icon && (
        <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
          {props.icon}
        </span>
      )}
    </>
  );

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <motion.a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={motionStyle}
        >
          {content}
        </motion.a>
      );
    }
    return (
      <MotionLink
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={props.href}
        className={baseClasses}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={motionStyle}
      >
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={baseClasses}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={motionStyle}
    >
      {content}
    </motion.button>
  );
}
