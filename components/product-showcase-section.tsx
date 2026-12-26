"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import { useLocale, useT } from "@/lib/i18n-context";
import { recording, SCREENSHOT_WIDTH, SCREENSHOT_HEIGHT, tourKeys } from "@/lib/landing-screenshots";
import Icon from "./ui/icon";

const SWIPE_THRESHOLD_PX = 48;
const icons = { plan: "calendar", import: "imports", mask: "mask", review: "review", groups: "groups" } as const;

export default function ProductShowcaseSection() {
  const { demo } = useT();
  const locale = useLocale();
  const controls = demo.carouselControls;
  const [active, setActive] = useState(0);
  const [playback, setPlayback] = useState<"paused" | "tour" | "clip">("paused");
  const [ended, setEnded] = useState(false);
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const progressBar = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const key = tourKeys[active];
  const clip = recording(key, locale);
  const screen = demo.fixedScreens[active];
  const playing = playback !== "paused";
  const label = playing ? controls.pause : ended ? controls.replay : controls.play;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlayback(preference.matches ? "paused" : "tour");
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
    const player = video.current;
    if (!player || !playing || !visible) return;
    let current = true;
    const sync = () => {
      if (document.hidden) player.pause();
      else player.play().catch(() => { if (current) setPlayback("paused"); });
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      current = false;
      player.pause();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [visible, playing, clip.video]);

  function select(index: number, fromMenu = false) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (fromMenu && stage.current && !visible) {
      stage.current.scrollIntoView({ block: "center", behavior: reduced ? "instant" : "smooth" });
    }
    if (index === active && video.current) video.current.currentTime = 0;
    setEnded(false);
    setPlayback(reduced ? "paused" : "clip");
    setActive((index + tourKeys.length) % tourKeys.length);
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
      onFocusCapture={(event) => {
        if (playback === "tour" && event.target.matches(":focus-visible")) setPlayback("paused");
      }}>
      <div className="showcase-lead">
        <p className="eyebrow">{demo.showcaseBadge}</p>
        <h2 className="display" id="gallery-title">
          <span>{demo.showcaseHeading}</span>
          <span className="current-feature">{screen.label}</span>
        </h2>
      </div>
      <div ref={stage} className="showcase-stage" data-scene={key}
        onTouchStart={({ touches, target }) => {
          touch.current = touches.length === 1 && !(target instanceof Element && target.closest("button"))
            ? { x: touches[0].clientX, y: touches[0].clientY } : null;
        }} onTouchEnd={swipe} onTouchCancel={() => { touch.current = null; }}>
        <button type="button" className="round-control previous" aria-label={controls.previous}
          onClick={() => select(active - 1)}><Icon name="back" /></button>
        <div className="device">
          <video ref={video} key={clip.video} src={clip.video} poster={clip.src} muted playsInline preload="none"
            width={SCREENSHOT_WIDTH} height={SCREENSHOT_HEIGHT} aria-label={screen.alt}
            onTimeUpdate={({ currentTarget: player }) => {
              const progress = player.duration ? player.currentTime / player.duration : 0;
              progressBar.current?.style.setProperty("--progress", String(progress));
            }}
            onEnded={() => {
              if (playback === "tour") setActive((active + 1) % tourKeys.length);
              else { setEnded(true); setPlayback("paused"); }
            }}
            onError={() => setPlayback("paused")} />
        </div>
        <button type="button" className="round-control next" aria-label={controls.next}
          onClick={() => select(active + 1)}><Icon name="arrow" /></button>
        <div className="slide-controls">
          <span>0{active + 1} / 0{tourKeys.length}</span>
          <button type="button" aria-label={label + " · " + demo.recording}
            data-analytics-click={playing ? "pause_clip" : "play_clip"} data-analytics-section={key}
            onClick={() => {
              setEnded(false);
              setPlayback(playing ? "paused" : "clip");
            }}>
            <Icon size={16} name={playing ? "pause" : "play"} /> {label}
          </button>
          <span>{demo.recording}</span>
        </div>
        <div key={key} ref={progressBar} className="clip-progress" aria-hidden="true" />
      </div>
      <div role="group" aria-label={demo.showcaseIntro} className="screen-options">
        {tourKeys.map((name, index) => {
          const item = demo.fixedScreens[index];
          return (
            <div className="tour-option" key={name}>
              <button type="button" aria-pressed={index === active} aria-controls={"feature-" + name}
                data-analytics-click={name} data-analytics-section="showcase"
                onClick={() => select(index, true)}>
                <Icon name={icons[name]} size={23} />
                <span className="feature-label">{item.label}</span>
                <span className="feature-short">{item.shortLabel}</span>
                <Icon name={index === active ? "down" : "arrow"} size={18} />
              </button>
              <p hidden={index !== active} id={"feature-" + name}>{item.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
