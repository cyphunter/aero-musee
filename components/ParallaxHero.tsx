"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

export function ParallaxHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "25%"]);
  const planeX = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "40%"]);
  const planeY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-20%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative isolate h-[100svh] min-h-[700px] w-full overflow-hidden bg-sky-deep text-ivory"
      aria-label="Présentation du musée"
    >
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <Image
          src="/images/avions/noratlas-sunset.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sky-deep/80 via-sky-mid/60 to-ink/85" />
        <div
          className="absolute -top-32 right-0 h-[640px] w-[640px] rounded-full bg-sky-light/20 blur-[140px]"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-40 -left-32 h-[560px] w-[560px] rounded-full bg-copper/15 blur-[140px]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sky-deep via-sky-deep/30 to-sky-deep/60" />
        <div className="tech-grid absolute inset-0 opacity-20" aria-hidden="true" />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute right-[5%] top-[18%] hidden h-[40vh] w-[50vw] max-w-[800px] text-copper/30 lg:block"
        style={{ x: planeX, y: planeY }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 600 240"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          fill="none"
        >
          <g stroke="currentColor" strokeWidth="0.6">
            <path d="M40 120 L520 120 L580 100 L580 140 L520 130 L40 130 Z" fill="currentColor" fillOpacity="0.08" />
            <path d="M180 120 L240 60 L280 60 L260 120" fill="currentColor" fillOpacity="0.1" />
            <path d="M180 130 L240 190 L280 190 L260 130" fill="currentColor" fillOpacity="0.1" />
            <path d="M380 120 L420 90 L450 90 L440 120" fill="currentColor" fillOpacity="0.1" />
            <path d="M380 130 L420 160 L450 160 L440 130" fill="currentColor" fillOpacity="0.1" />
            <circle cx="100" cy="125" r="6" fill="currentColor" fillOpacity="0.2" />
            <circle cx="100" cy="125" r="2" fill="currentColor" />
            <circle cx="160" cy="125" r="6" fill="currentColor" fillOpacity="0.2" />
            <circle cx="160" cy="125" r="2" fill="currentColor" />
            <path d="M40 100 L40 150" />
            <path d="M580 100 L580 140" />
            <line x1="0" y1="125" x2="40" y2="125" strokeDasharray="2 4" opacity="0.5" />
            <line x1="580" y1="120" x2="640" y2="120" strokeDasharray="2 4" opacity="0.5" />
          </g>
        </svg>
      </motion.div>

      <motion.div
        className="absolute inset-0 flex flex-col justify-end"
        style={{ y: contentY, opacity }}
      >
        <div className="mx-auto w-full max-w-[1400px] px-6 pb-32 lg:px-10 lg:pb-44">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="eyebrow flex items-center gap-3 text-copper-bright"
              >
                <span className="h-px w-12 bg-copper" />
                Aérodrome de Vannes-Monterblanc — Bretagne
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="fluid-h1 mt-6 font-display text-balance"
              >
                Un siècle d'aviation,{" "}
                <span className="italic text-copper-bright">préservé.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="fluid-lead mt-8 max-w-xl text-ivory/75"
              >
                Trois hangars historiques de 1940, une collection d'avions
                militaires, la conquête spatiale d'Apollo à Ariane. Embarquez
                pour un voyage dans l'histoire de l'aéronautique en Bretagne.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end"
            >
              <MagneticButton
                href="/visiter/horaires-tarifs"
                variant="secondary"
                icon={<ArrowDown className="h-4 w-4 -rotate-45" />}
              >
                Préparer ma visite
              </MagneticButton>
              <MagneticButton
                href="/musee/nos-avions"
                variant="outline"
              >
                Voir la collection
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute inset-x-0 bottom-8 flex justify-center"
      >
        <div className="flex flex-col items-center gap-3 text-xs uppercase tracking-[0.3em] text-ivory/50">
          <span>Découvrir</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
