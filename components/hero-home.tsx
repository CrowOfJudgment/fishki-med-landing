import Image from "next/image";
import type { Locale, Messages } from "@/lib/i18n";
import type { SitePlatform } from "@/lib/site";
import { captures } from "@/lib/landing-screenshots";
import PlatformActions from "./platform-actions";
import Icon from "./ui/icon";

const highlightIcons = ["imports", "mask", "review", "groups"] as const;

export default function HeroHome({ platform, locale, copy }: {
  platform: SitePlatform;
  locale: Locale;
  copy: Messages["hero"];
}) {
  const screens = captures(locale);
  const android = platform === "android";

  return (
    <section className="hero" aria-labelledby="hero-title" data-platform={platform}>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <Icon name={android ? "android" : "cards"} size={android ? 25 : 19} />
            {android ? copy.androidAvailability : copy.kicker}
          </p>
          <h1 className="display" id="hero-title">{copy.title} <em>{copy.accent}</em></h1>
          <p className="hero-intro">{copy.subtitle}</p>
          <PlatformActions platform={platform} />
          <p className="free-note"><Icon name="check" size={18} />{copy.free}</p>
        </div>

        <div className="hero-art">
          <div className="hero-ribbon">
            <Image src="/images/fold.svg" alt="" fill unoptimized priority fetchPriority="high" />
          </div>
          <div className="device">
            {/* Preload the same compressed WebP that the phone displays. */}
            <Image {...screens.editor} alt={copy.screenAlt} priority unoptimized fetchPriority="high" />
          </div>
          <div className="floating-screen decks">
            <Image {...screens.decks} priority unoptimized alt="" />
          </div>
          <div className="floating-screen daily">
            <Image {...screens.today} priority unoptimized alt="" />
          </div>
        </div>
      </div>

      <div className="benefit-strip" id="why-fishki">
        <ul className="wrap">
          {copy.highlights.map(([name, text], index) => (
            <li key={name}>
              <Icon name={highlightIcons[index]} size={29} />
              <div><strong>{name}</strong><span>{text}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
