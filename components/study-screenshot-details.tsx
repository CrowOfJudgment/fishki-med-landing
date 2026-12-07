import Image from "next/image";
import type { Messages } from "@/lib/i18n";
import { LANDING_DETAILS } from "@/lib/landing-screenshots";

const imageClass = "h-auto w-full rounded-2xl border border-[#B9DDD5] bg-white shadow-sm";

export function StudySetup({ copy }: { copy: Messages["screenshotDetails"]["setup"] }) {
  return (
    <section aria-labelledby="study-setup-title" className="py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 xl:max-w-7xl">
        <div className="grid items-center gap-6 rounded-[2rem] border border-[#B9DDD5] bg-[#E7F1EE] p-5 sm:p-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10">
          <div className="mx-auto w-full max-w-[36rem]">
            <h2 id="study-setup-title" className="text-balance font-display text-3xl font-semibold leading-tight text-[#002838] sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mb-5 mt-3 max-w-prose leading-7 text-[#274D53]">{copy.description}</p>
            <Image {...LANDING_DETAILS.decks} alt={copy.decks}
              sizes="(min-width: 1280px) 576px, (min-width: 1024px) min(576px, calc(54.55vw - 84px)), (min-width: 640px) 576px, calc(100vw - 74px)"
              className={imageClass} />
          </div>
          <div className="mx-auto w-full max-w-[20rem] lg:max-w-none">
            <Image {...LANDING_DETAILS.studyMode} alt={copy.studyMode}
              sizes="(min-width: 1280px) 512px, (min-width: 1152px) 454px, (min-width: 1024px) calc(45.45vw - 70px), (min-width: 394px) 320px, calc(100vw - 74px)"
              className={imageClass} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function StudyStatistics({ copy }: { copy: Messages["screenshotDetails"]["statistics"] }) {
  return (
    <section aria-labelledby="study-statistics-title" className="py-10 sm:py-16">
      <figure className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 id="study-statistics-title" className="text-center font-display text-3xl font-semibold text-[#002838] sm:text-4xl">
          {copy.title}
        </h2>
        <p className="mx-auto mt-3 max-w-prose text-center leading-7 text-[#274D53]">{copy.description}</p>
        <div className="mt-6 grid items-center gap-3 md:grid-cols-[1.2fr_1fr] md:gap-5">
          <Image {...LANDING_DETAILS.effectiveness} alt={copy.effectiveness}
            sizes="(min-width: 1024px) 520px, (min-width: 768px) 53vw, calc(100vw - 32px)"
            className={imageClass} />
          <div className="grid gap-3 md:gap-5">
            <Image {...LANDING_DETAILS.memory} alt={copy.memory}
              sizes="(min-width: 1024px) 440px, (min-width: 768px) 44vw, calc(100vw - 32px)"
              className={imageClass} />
            <Image {...LANDING_DETAILS.consistency} alt={copy.consistency}
              sizes="(min-width: 1024px) 440px, (min-width: 768px) 44vw, calc(100vw - 32px)"
              className={imageClass} />
          </div>
        </div>
      </figure>
    </section>
  );
}
