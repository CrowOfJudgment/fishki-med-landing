"use client";

import PlatformActions from "./platform-actions";
import { useT } from "@/lib/i18n-context";

export default function HeroHome({ android }: { android: boolean }) {
  const t = useT();

  return (
    <section className="relative overflow-hidden scroll-mt-28 py-12 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_18%,rgba(185,221,213,0.65),transparent_30%),radial-gradient(circle_at_88%_22%,rgba(120,194,183,0.2),transparent_28%)]"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="mx-auto max-w-5xl font-display text-5xl font-semibold leading-[1.04] tracking-tight text-balance text-[#002838] sm:text-6xl lg:text-7xl">
            {t.hero.title}
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#274D53] sm:text-xl">
            {t.hero.subtitle}
          </p>

          <PlatformActions android={android} />


        </div>
      </div>
    </section>
  );
}
