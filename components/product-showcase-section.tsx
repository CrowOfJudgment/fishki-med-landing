"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import { useT } from "@/lib/i18n-context";

import {
  LANDING_SCREENSHOTS,
  SCREENSHOT_WIDTH,
  SCREENSHOT_HEIGHT,
} from "@/lib/landing-screenshots";

type ShowcaseScreen = {
  key: keyof typeof LANDING_SCREENSHOTS;
  number: string;
  label: string;
  title: string;
  description: string;
};

const AUTOPLAY_INTERVAL_MS = 5000;
const SWIPE_THRESHOLD_PX = 48;

export default function ProductShowcaseSection() {
  const t = useT();
  const [active, setActive] = useState(0);
  const [activeView, setActiveView] = useState(0);
  const [paused, setPaused] = useState(true);
  const [interacting, setInteracting] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const screens = (t.demo.fixedScreens as ShowcaseScreen[]).map((screen) => ({
    ...screen, images: LANDING_SCREENSHOTS[screen.key],
  }));
  const controls = t.demo.carouselControls;
  const screen = screens[active] ?? screens[0];
  const screenshot = screen?.images[activeView] ?? screen?.images[0];
  const rotating = !paused && !interacting;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!rotating || screens.length < 2) return;
    const interval = setInterval(() => {
      if (document.hidden) return;
      setActive((current) => (current + 1) % screens.length);
      setActiveView(0);
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [rotating, screens.length]);

  const goToSlide = (index: number) => {
    setActive((index + screens.length) % screens.length);
    setActiveView(0);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    setPaused(true);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const endX = event.changedTouches[0]?.clientX ?? null;
    if (touchStartX.current !== null && endX !== null) {
      const delta = touchStartX.current - endX;
      if (Math.abs(delta) > SWIPE_THRESHOLD_PX) {
        goToSlide(delta > 0 ? active + 1 : active - 1);
      }
    }
    touchStartX.current = null;
  };

  if (!screen || !screenshot) return null;

  return (
    <section id="how-it-works" className="scroll-mt-28 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-[#B9DDD5] bg-[#E7F1EE] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#0F766E]">
            {t.demo.showcaseBadge}
          </span>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-balance text-[#002838] sm:text-5xl">
            {t.demo.showcaseHeading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#274D53]">
            {t.demo.showcaseIntro}
          </p>
        </div>

        <div
          className="relative mx-auto mt-12 max-w-6xl overflow-hidden rounded-[2rem] border border-[#B9DDD5] bg-[#E7F1EE] shadow-[0_28px_70px_rgba(39,77,83,0.12)]"
          style={{ touchAction: "pan-y" }}
          onMouseEnter={() => setInteracting(true)}
          onMouseLeave={() => setInteracting(false)}
          onFocusCapture={() => setPaused(true)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => { touchStartX.current = null; }}
          aria-roledescription="carousel"
          aria-label={t.demo.showcaseHeading}
        >
          <div className="pointer-events-none absolute -left-28 top-10 h-72 w-72 rounded-full bg-[#B9DDD5]/55 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#78C2B7]/20 blur-3xl" />

          <div className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 pt-6 sm:px-9 sm:pt-8 lg:justify-start lg:px-14">
            <button
              type="button"
              onClick={() => goToSlide(active - 1)}
              aria-label={controls.previous}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#B9DDD5] bg-[#F4F7F5] text-2xl leading-none text-[#0F766E] shadow-sm transition hover:bg-white active:scale-95"
            >
              ‹
            </button>
            <div className="flex">
              {screens.map((item, index) => (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`${controls.goTo} ${index + 1}`}
                  aria-current={index === active ? "true" : undefined}
                  className="inline-flex h-11 min-w-7 items-center justify-center rounded-full"
                >
                  <span className={`h-2 rounded-full transition-all ${index === active
                    ? "w-5 bg-[#0F766E]"
                    : "w-2 bg-[#5D797D]"}`} />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => goToSlide(active + 1)}
              aria-label={controls.next}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#B9DDD5] bg-[#F4F7F5] text-2xl leading-none text-[#0F766E] shadow-sm transition hover:bg-white active:scale-95"
            >
              ›
            </button>
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              className="grid min-h-11 place-items-center rounded-full px-3 text-xs font-semibold text-[#0F766E] underline underline-offset-2"
            >
              <span className={`col-start-1 row-start-1 ${paused ? "" : "invisible"}`}>
                {controls.play}
              </span>
              <span className={`col-start-1 row-start-1 ${paused ? "invisible" : ""}`}>
                {controls.pause}
              </span>
            </button>
          </div>

          <div aria-live={rotating ? "off" : "polite"} className="relative grid items-center gap-8 px-5 pb-8 pt-5 sm:px-9 sm:pb-10 lg:min-h-[760px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:px-14 lg:pb-12">
            {/* Overlapping panels reserve space for the tallest caption at this width. */}
            <div className="order-2 grid min-w-0 pb-2 text-center lg:order-1 lg:pb-0 lg:text-left">
              {screens.map((item) => {
                const isActive = item.key === screen.key;

                return (
                  <div
                    key={item.key}
                    inert={!isActive}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 motion-safe:transition-opacity ${isActive
                      ? "opacity-100 motion-safe:delay-150 motion-safe:duration-300 motion-safe:ease-out"
                      : "opacity-0 motion-safe:duration-150 motion-safe:ease-in"}`}
                  >
                    <span className="inline-flex rounded-full border border-[#B9DDD5] bg-[#F4F7F5] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0F766E]">
                      {item.label}
                    </span>
                    <h3 className="mx-auto mt-5 max-w-md font-display text-3xl font-semibold leading-tight text-[#002838] sm:text-4xl lg:mx-0">
                      {item.title}
                    </h3>
                    <p className="mx-auto mt-4 max-w-md text-base leading-7 text-[#274D53] lg:mx-0">
                      {item.description}
                    </p>
                    {item.images.length > 1 ? (
                      <div className="mt-5">
                        <p className="text-xs font-medium text-[#274D53]">
                          {t.demo.screenshotViews}
                        </p>
                        <div
                          role="group"
                          aria-label={t.demo.screenshotViews}
                          className="mt-2 flex flex-wrap justify-center gap-2 lg:justify-start"
                        >
                          {item.images.map((image, index) => (
                            <button
                              key={image.view}
                              type="button"
                              aria-pressed={isActive && activeView === index}
                              onClick={() => setActiveView(index)}
                              className={`min-h-10 rounded-full border px-3 py-2 text-xs font-semibold transition ${isActive && activeView === index ? "border-[#0F766E] bg-[#0F766E] text-white" : "border-[#B9DDD5] bg-white/70 text-[#0F766E] hover:bg-white"}`}
                            >
                              {t.demo.screenshotViewLabels[image.view]}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="order-1 flex items-center justify-center lg:order-2">
              <div className="w-full max-w-[27rem] overflow-hidden rounded-[4.5rem] border-[10px] border-[#0B1418] bg-[#0B1418] shadow-[0_24px_60px_rgba(0,40,56,0.2)]">
                <div className="isolate grid overflow-hidden rounded-[3.75rem]">
                  {screens.flatMap((item) => item.images.map((image) => {
                    const isActive = image.src === screenshot.src;

                    return (
                      <Image
                        key={image.src}
                        src={image.src}
                        alt={`${item.label}: ${t.demo.screenshotViewLabels[image.view]}`}
                        aria-hidden={!isActive}
                        width={SCREENSHOT_WIDTH}
                        height={SCREENSHOT_HEIGHT}
                        sizes="(min-width: 640px) 432px, calc(100vw - 72px)"
                        className={`col-start-1 row-start-1 h-auto w-full select-none mix-blend-plus-lighter motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-in-out ${isActive ? "opacity-100" : "pointer-events-none opacity-0"}`}
                        draggable={false}
                      />
                    );
                  }))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
