"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { type Aircraft, aircraftCategories } from "@/lib/data/aircraft";
import { cn } from "@/lib/utils";

type Props = {
  aircraft: Aircraft;
  variant?: "card" | "feature";
  className?: string;
};

export function AircraftCard({ aircraft, variant = "card", className }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-50, 50], [4, -4]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-50, 50], [-4, 4]), {
    stiffness: 200,
    damping: 20,
  });

  function handleMouseMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const isFeature = variant === "feature";
  const category = aircraftCategories[aircraft.category];
  const href = `/musee/nos-avions/${aircraft.slug}`;
  const label = `Découvrir ${aircraft.name}`;

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className={cn("h-full", className)}
    >
      <Link
        ref={ref}
        href={href}
        aria-label={label}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "group relative block overflow-hidden rounded-lg bg-cream transition-shadow duration-500 hover:shadow-[var(--shadow-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-ivory",
          isFeature ? "h-[520px]" : "h-[420px]",
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-sky-mid via-sky-deep to-ink">
          {aircraft.image ? (
            <Image
              src={aircraft.image}
              alt={aircraft.name}
              fill
              sizes={isFeature ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
              className="object-cover opacity-80 transition-transform duration-[1.4s] ease-out group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-sky-mid to-sky-deep">
              <svg
                viewBox="0 0 200 80"
                className="h-32 w-32 text-copper/30"
                aria-hidden="true"
              >
                <path
                  d="M10 40 L80 40 L100 20 L120 40 L190 40 L160 50 L110 50 L100 70 L90 50 L40 50 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          )}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />

        <div className="absolute left-6 top-6 z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-sky-deep/40 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-copper" />
            {category.label}
          </span>
        </div>

        <div className="absolute right-6 top-6 z-10 font-display text-3xl text-ivory/30">
          {aircraft.firstFlight}
        </div>

        <div className="absolute inset-x-6 bottom-6 z-10 text-ivory">
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h3
                className={cn(
                  "font-display tracking-tight",
                  isFeature ? "text-3xl lg:text-4xl" : "text-2xl",
                )}
              >
                {aircraft.name}
              </h3>
              {aircraft.nickname && (
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-copper-bright">
                  « {aircraft.nickname} »
                </p>
              )}
              <p className="mt-3 text-sm text-ivory/70">
                {aircraft.manufacturer} · {aircraft.origin}
              </p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ivory/20 bg-sky-deep/40 backdrop-blur transition-all duration-300 group-hover:border-copper group-hover:bg-copper group-hover:text-sky-deep">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
