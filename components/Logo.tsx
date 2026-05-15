import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const colorClass = variant === "light" ? "text-ivory" : "text-sky-deep";
  const accentClass = variant === "light" ? "text-copper-bright" : "text-copper";

  return (
    <Link
      href="/"
      aria-label="Morbihan Aéro Musée — Retour à l'accueil"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "h-10 w-10 transition-transform duration-500 group-hover:rotate-12",
          accentClass,
        )}
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r="22"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.3"
        />
        <circle
          cx="24"
          cy="24"
          r="16"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.5"
        />
        <path
          d="M24 4 L26 22 L44 24 L26 26 L24 44 L22 26 L4 24 L22 22 Z"
          fill="currentColor"
        />
        <circle cx="24" cy="24" r="2" fill="currentColor" />
      </svg>
      <span className={cn("flex flex-col leading-none", colorClass)}>
        <span className="font-display text-xl font-medium tracking-tight">
          Morbihan
        </span>
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.25em] opacity-80">
          Aéro Musée
        </span>
      </span>
    </Link>
  );
}
