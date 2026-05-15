import { type ReactNode } from "react";
import Image from "next/image";
import { Breadcrumbs } from "./Breadcrumbs";
import { SectionReveal } from "./SectionReveal";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { name: string; path: string }[];
  children?: ReactNode;
  backgroundImage?: string;
  backgroundAlt?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
  backgroundImage,
  backgroundAlt = "",
}: Props) {
  return (
    <section className="relative grain overflow-hidden bg-sky-deep pt-32 pb-20 text-ivory lg:pt-44 lg:pb-28">
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage}
            alt={backgroundAlt}
            fill
            priority
            sizes="100vw"
            className="absolute inset-0 object-cover opacity-30"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-sky-deep/80 via-sky-deep/70 to-sky-deep"
            aria-hidden="true"
          />
        </>
      )}
      <div className="tech-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-copper/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-sky-light/20 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        {breadcrumbs && (
          <div className="mb-10">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}

        <div className="max-w-4xl">
          <SectionReveal>
            {eyebrow && <p className="eyebrow text-copper">{eyebrow}</p>}
            <h1 className="fluid-h1 mt-4 text-balance font-display">
              {title}
            </h1>
            {description && (
              <p className="fluid-lead mt-8 max-w-2xl text-pretty text-ivory/75">
                {description}
              </p>
            )}
            {children && <div className="mt-10">{children}</div>}
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
