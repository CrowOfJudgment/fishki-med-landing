import Image from "next/image";
import type { Messages } from "@/lib/i18n";
import { LANDING_DETAILS, LANDING_SCREENSHOTS, SCREENSHOT_WIDTH, SCREENSHOT_HEIGHT } from "@/lib/landing-screenshots";
import PlatformActions from "./platform-actions";
import Icon from "./ui/icon";

const highlightIcons = ["imports", "review", "calendar", "offline"] as const;

export default function HeroHome({ android, copy }: { android: boolean; copy: Messages["hero"] }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><Icon name="cards" size={19} />{copy.kicker}</p>
          <h1 className="display" id="hero-title">{copy.title} <em>{copy.accent}</em></h1>
          <p className="hero-intro">{copy.subtitle}</p>
          <PlatformActions android={android} />
        </div>

        <div className="hero-art">
          <div className="hero-ribbon">
            <Image src="/images/fold.svg" alt="" fill unoptimized priority fetchPriority="high" />
          </div>
          <div className="device">
            <Image src={LANDING_SCREENSHOTS.imageOcclusion[0].src}
              alt={copy.screenAlt} width={SCREENSHOT_WIDTH} height={SCREENSHOT_HEIGHT}
              loading="eager" fetchPriority="high" quality={90}
              sizes="(min-width: 780px) 480px, 72vw" />
          </div>
          <div className="floating-screen decks">
            <Image {...LANDING_DETAILS.decks} priority unoptimized alt="" />
          </div>
          <div className="floating-screen consistency">
            <Image {...LANDING_DETAILS.consistency} priority unoptimized alt="" />
          </div>
        </div>
      </div>

      <div className="benefit-strip" id="why-fishki">
        <ul className="wrap">
          {copy.highlights.map(([name, text], index) => (
            <li key={name} id={index === 3 ? "offline" : undefined}>
              <Icon name={highlightIcons[index]} size={29} />
              <div><strong>{name}</strong><span>{text}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
