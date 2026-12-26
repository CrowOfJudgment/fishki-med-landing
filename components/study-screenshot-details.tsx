"use client";

import Image from "next/image";
import { useState } from "react";
import { LANDING_DETAILS } from "@/lib/landing-screenshots";
import { useT } from "@/lib/i18n-context";
import Icon from "./ui/icon";

const captures = [LANDING_DETAILS.todayPlan, LANDING_DETAILS.studyMode, LANDING_DETAILS.effectiveness, LANDING_DETAILS.memory];

export default function StudyDetails() {
  const { screenshotDetails: copy } = useT();
  const [selected, setSelected] = useState(0);

  return (
    <section className="study-details" id="exam-planning" aria-labelledby="details-title">
      <div className="wrap">
        <div>
          <h2 id="details-title" className="display">{copy.title}</h2>
          {copy.tabs.map(([title, description], index) => (
            <div key={title} className="study-option">
              <h3>
                <button type="button" onClick={() => setSelected(index)}
                  aria-expanded={selected === index} aria-controls={"detail-" + index}>
                  {title}<Icon name={selected === index ? "down" : "arrow"} size={19} />
                </button>
              </h3>
              <p id={"detail-" + index} hidden={selected !== index}>{description}</p>
            </div>
          ))}
        </div>
        <div className="study-preview">
          <Image key={selected} {...captures[selected]} alt={copy.tabs[selected][2]}
            sizes="(min-width: 960px) 410px, (min-width: 780px) 40vw, (min-width:480px) 340px, 83vw" />
        </div>
      </div>
    </section>
  );
}
