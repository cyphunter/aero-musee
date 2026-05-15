import { MagneticButton } from "@/components/MagneticButton";
import { ArrowUpRight, Plane } from "lucide-react";

export const metadata = {
  title: "404 — Page introuvable",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative grain flex min-h-[100svh] items-center overflow-hidden bg-sky-deep text-ivory">
      <div
        className="absolute -top-20 right-0 h-96 w-96 rounded-full bg-copper/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-sky-light/20 blur-[120px]"
        aria-hidden="true"
      />
      <div className="tech-grid absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="relative mx-auto max-w-3xl px-6 py-32 text-center">
        <Plane className="mx-auto h-12 w-12 text-copper" />
        <p className="mt-8 font-display text-[12rem] leading-none text-copper-bright lg:text-[18rem]">
          404
        </p>
        <h1 className="mt-2 fluid-h2 font-display text-balance">
          Hors radar.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-pretty text-ivory/75">
          La page que vous cherchez n'existe pas ou a été déplacée.
          Revenons sur la piste principale.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <MagneticButton
            href="/"
            variant="secondary"
            icon={<ArrowUpRight className="h-4 w-4" />}
          >
            Retour à l'accueil
          </MagneticButton>
          <MagneticButton href="/musee/nos-avions" variant="outline">
            Voir la collection
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
