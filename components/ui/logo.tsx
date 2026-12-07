"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/i18n-context";
import { localizedPath } from "@/lib/site";
import logoImage from "../../logo.png";

export default function Logo({
  className = "",
  horizontal = false,
}: {
  className?: string;
  horizontal?: boolean;
}) {
  const locale = useLocale();
  return (
    <Link
      href={`${localizedPath("/", locale)}#top`}
      aria-label="Fishki"
      data-analytics-click="logo_home"
      data-analytics-section="navigation"
      className={`inline-flex shrink-0 items-center ${horizontal ? "gap-1.5 sm:gap-3" : "gap-2.5"} ${className}`.trim()}
    >
      <Image
        src={logoImage}
        alt=""
        priority
        quality={100}
        sizes={horizontal ? "48px" : "64px"}
        className={
          horizontal
            ? "h-8 w-8 shrink-0 rounded-[22%] object-contain sm:h-11 sm:w-11"
            : "h-auto w-[38%] max-w-16 shrink-0 rounded-[22%] object-contain"
        }
      />
      <span className="font-display text-[1.25em] font-semibold tracking-tight text-[#002838]">
        Fishki
      </span>
    </Link>
  );
}
