import Image from "next/image";
import type { Locale, Messages } from "@/lib/i18n";
import { captures } from "@/lib/landing-screenshots";
import Icon from "./ui/icon";

export default function StudyDetails({ locale, copy }: { locale: Locale; copy: Messages["screenshotDetails"] }) {
  const images = captures(locale);

  return (
    <section className="study-details" id="exam-planning" aria-labelledby="details-title">
      <div className="wrap">
        <div>
          <p className="eyebrow"><Icon name="calendar" size={18} />{copy.badge}</p>
          <h2 id="details-title" className="display">{copy.title} <em>{copy.accent}</em></h2>
          <p className="example-text">{copy.description}</p>
          <p id="offline" className="offline-note"><Icon name="offline" size={20} />{copy.note}</p>
        </div>
        <div className="study-preview">
          <Image {...images.progress} alt={copy.progressAlt} sizes="(min-width: 780px) 370px, 70vw" />
          <Image {...images.session} alt={copy.sessionAlt} sizes="(min-width: 780px) 400px, 72vw" />
        </div>
      </div>
    </section>
  );
}
