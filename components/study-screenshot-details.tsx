import Image from "next/image";
import type { Messages } from "@/lib/i18n";
import { LANDING_DETAILS } from "@/lib/landing-screenshots";

const imageFrameClass = "rounded-[1.75rem] border border-[#B9DDD5] bg-white shadow-sm";

export function StudySetup({ copy }: { copy: Messages["screenshotDetails"]["setup"] }) {
  return (
    <section aria-labelledby="study-setup-title" className="py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 xl:max-w-7xl">
        <div className="grid items-center gap-6 rounded-[2rem] border border-[#B9DDD5] bg-[#E7F1EE] px-3 py-5 sm:px-5 sm:py-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-8">
          <div className="mx-auto w-full max-w-[36rem] xl:max-w-[39rem]">
            <h2 id="study-setup-title" className="text-balance font-display text-3xl font-semibold leading-tight text-[#002838] sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mb-5 mt-3 max-w-prose leading-7 text-[#274D53]">{copy.description}</p>
            <CroppedScreenshot screenshot={LANDING_DETAILS.decks} alt={copy.decks}
              crop={{ top: 27, bottom: 37, horizontal: 24 }}
              sizes="(min-width: 1280px) 647px, (min-width: 1024px) calc(56.71vw - 76px), (min-width: 640px) min(597px, calc(103.96vw - 96px)), calc(103.96vw - 62px)" />
          </div>
          <div className="mx-auto w-full max-w-[20rem] sm:max-w-[23rem] lg:max-w-none">
            <CroppedScreenshot screenshot={LANDING_DETAILS.studyMode} alt={copy.studyMode}
              crop={{ top: 1, bottom: 11, horizontal: 24 }}
              sizes="(min-width: 1280px) 541px, (min-width: 1152px) 481px, (min-width: 1024px) calc(47.26vw - 64px), (min-width: 640px) 381px, (min-width: 378px) 331px, calc(103.96vw - 62px)" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CroppedScreenshot({ screenshot, alt, sizes, crop }: {
  screenshot: { src: string; width: number; height: number };
  alt: string;
  sizes: string;
  crop: { top: number; bottom: number; horizontal?: number };
}) {
  // The cards sit at different heights in the source screenshots.
  const { top, bottom, horizontal = 8 } = crop;
  const croppedWidth = screenshot.width - 2 * horizontal;
  const croppedHeight = screenshot.height - top - bottom;

  return (
    <div className={`overflow-hidden ${imageFrameClass}`}>
      <div className="relative" style={{ aspectRatio: `${croppedWidth} / ${croppedHeight}` }}>
        <Image {...screenshot} alt={alt} sizes={sizes}
          className="absolute left-1/2 h-auto max-w-none -translate-x-1/2"
          style={{
            top: `${(-top / croppedHeight) * 100}%`,
            width: `${(screenshot.width / croppedWidth) * 100}%`,
          }} />
      </div>
    </div>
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
          <CroppedScreenshot screenshot={LANDING_DETAILS.effectiveness} alt={copy.effectiveness}
            crop={{ top: 13, bottom: 0, horizontal: 20 }}
            sizes="(min-width: 1024px) 520px, (min-width: 768px) 53vw, calc(100vw - 32px)" />
          <div className="grid gap-3 md:gap-5">
            <CroppedScreenshot screenshot={LANDING_DETAILS.memory} alt={copy.memory}
              crop={{ top: 8, bottom: 7 }}
              sizes="(min-width: 1024px) 440px, (min-width: 768px) 44vw, calc(100vw - 32px)" />
            <CroppedScreenshot screenshot={LANDING_DETAILS.consistency} alt={copy.consistency}
              crop={{ top: 0, bottom: 7 }}
              sizes="(min-width: 1024px) 440px, (min-width: 768px) 44vw, calc(100vw - 32px)" />
          </div>
        </div>
      </figure>
    </section>
  );
}
