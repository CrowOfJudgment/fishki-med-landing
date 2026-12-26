"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { useLocale, useT } from "@/lib/i18n-context";
import { LANDING_SCREENSHOTS, SCREENSHOT_WIDTH, SCREENSHOT_HEIGHT, studySession } from "@/lib/landing-screenshots";
import Icon from "./ui/icon";

const AUTOPLAY_INTERVAL_MS = 5000;
const SWIPE_THRESHOLD_PX = 48;

export default function ProductShowcaseSection() {
  const { demo } = useT();
  const locale = useLocale();
  const screens = demo.fixedScreens;
  const controls = demo.carouselControls;
  const [active, setActive] = useState(0);
  const [view, setView] = useState(0);
  const [playback, setPlayback] = useState<"paused" | "autoplay" | "clip">("paused");
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const screen = screens[active];
  const images = screen.key === "dailyStudy" ? studySession(locale)
    : LANDING_SCREENSHOTS[screen.key as keyof typeof LANDING_SCREENSHOTS];
  const image = images[view] ?? images[0];
  const recording = "video" in image;
  const clipLabel = demo.screenshotViewLabels.recording + " · 0:09";
  const playing = playback !== "paused";
  const rotating = visible && playing;

  function pause() {
    setPlayback("paused");
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlayback(preference.matches ? "paused" : "autoplay");
    sync();
    preference.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= 0.4);
    }, { threshold: [0, 0.4] });
    if (stage.current) observer.observe(stage.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    // Let the entire gesture finish before moving to another screen.
    const player = video.current;
    if (player) {
      if (!rotating) {
        player.pause();
        return;
      }
      let current = true;
      player.play().catch(() => { if (current) pause(); });
      return () => { current = false; player.pause(); };
    }
    if (!rotating) return;
    const interval = setInterval(() => {
      if (document.hidden) return;
      setActive((current) => (current + 1) % screens.length);
      setView(0);
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [rotating, recording, screens.length]);

  function select(index: number) {
    pause();
    setActive((index + screens.length) % screens.length);
    setView(0);
  }

  function swipe(event: TouchEvent) {
    const start = touch.current;
    touch.current = null;
    const end = event.changedTouches[0];
    if (!start || !end) return;
    const delta = start.x - end.clientX;
    if (Math.abs(delta) > SWIPE_THRESHOLD_PX && Math.abs(delta) > Math.abs(start.y - end.clientY)) {
      select(active + Math.sign(delta));
    }
  }

  return (
    <section className="wrap showcase" id="how-it-works"
      aria-roledescription="carousel" aria-labelledby="gallery-title"
      onFocusCapture={(event) => { if (event.target.matches(":focus-visible")) pause(); }}>
      <div className="showcase-lead">
        <p className="eyebrow">{demo.showcaseBadge}</p>
        <h2 className="display" id="gallery-title">{demo.showcaseHeading}</h2>
      </div>
      <div ref={stage} className="showcase-stage" onTouchStart={({ touches, target }) => {
        if (target instanceof Element && target.closest("button")) return;
        if (touches.length !== 1) { touch.current = null; return; }
        touch.current = { x: touches[0].clientX, y: touches[0].clientY };
      }} onTouchEnd={swipe} onTouchCancel={() => { touch.current = null; }}>
        <button type="button" className="round-control previous" aria-label={controls.previous}
          onClick={() => select(active - 1)}><Icon name="back" /></button>
        <div className="device">
          {recording ? (
            <video ref={video} src={image.video} poster={image.src} muted playsInline preload="none"
              width={SCREENSHOT_WIDTH} height={SCREENSHOT_HEIGHT} aria-label={demo.recordingAlt}
              onEnded={() => {
                if (playback === "clip") pause();
                else { setActive((active + 1) % screens.length); setView(0); }
              }} onError={pause} />
          ) : (
            <Image key={image.src} src={image.src} alt={screen.label + " · " + demo.screenshotViewLabels[image.view]}
              width={SCREENSHOT_WIDTH} height={SCREENSHOT_HEIGHT} draggable={false}
              sizes="(min-width: 1000px) 284px, (min-width: 780px) 26vw, (min-width: 480px) 235px, 53vw" />
          )}
        </div>
        <button type="button" className="round-control next" aria-label={controls.next}
          onClick={() => select(active + 1)}><Icon name="arrow" /></button>
        <div className="slide-controls">
          <span>{screen.number} / {String(screens.length).padStart(2, "0")}</span>
          <button type="button" aria-label={recording
            ? (playing ? controls.pauseVideo : controls.playVideo) + " · " + clipLabel
            : (playing ? controls.pause : controls.play)}
            onClick={() => {
              setPlayback(playing ? "paused" : recording ? "clip" : "autoplay");
            }}>
            <Icon size={16} name={playing ? "pause" : "play"} />
            {recording && <span>{clipLabel}</span>}
          </button>
        </div>
      </div>
      <div className="feature-selection">
        <div role="group" aria-label={demo.showcaseIntro} className="screen-options">
          {screens.map((item, index) => (
            <button type="button" key={item.key}
              aria-pressed={index === active} aria-label={item.label}
              data-analytics-click={item.key} data-analytics-section="showcase"
              onClick={() => select(index)}>{item.label}</button>
          ))}
        </div>
        <div className="screen-info" aria-live={rotating ? "off" : "polite"} aria-atomic="true">
          <h3>{screen.title}</h3>
          <p>{screen.description}</p>
          {images.length > 1 && (
            <div className="view-switch" role="group" aria-label={demo.screenshotViews}>
              {images.map((capture, index) => (
                <button key={capture.view} type="button" aria-pressed={index === view}
                  onClick={() => { setPlayback("video" in capture ? "clip" : "paused"); setView(index); }}>
                  {demo.screenshotViewLabels[capture.view]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
