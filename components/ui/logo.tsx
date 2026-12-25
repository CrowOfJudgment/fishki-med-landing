"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/i18n-context";
import { localizedPath } from "@/lib/site";
import logoImage from "../../logo.png";

export default function Logo() {
  const locale = useLocale();
  return (
    <Link href={localizedPath("/", locale) + "#top"} className="brand"
      data-analytics-click="logo_home" data-analytics-section="navigation">
      <Image src={logoImage} alt="" width={46} height={46} quality={95} loading="eager" />
      Fishki
    </Link>
  );
}
