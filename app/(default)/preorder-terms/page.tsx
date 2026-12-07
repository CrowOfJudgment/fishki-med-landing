"use client";

import Link from "next/link";
import LegalText from "@/components/legal-text";
import { useLocale, useT } from "@/lib/i18n-context";
import { localizedPath } from "@/lib/site";

export default function PreorderTermsPage() {
  const t = useT();
  const locale = useLocale();

  return (
    <div className="bg-[#F4F7F5] pb-20 pt-8">
      <section className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-[2.25rem] border border-[#B9DDD5] bg-white/80 p-6 shadow-[0_24px_70px_rgba(39,77,83,0.08)] backdrop-blur-xl sm:p-10">
          <Link
            href={localizedPath("/", locale)}
            className="inline-flex rounded-full border border-[#B9DDD5] bg-[#E7F1EE] px-4 py-2 text-sm font-semibold text-[#0F766E] transition hover:bg-white"
          >
            {t.preorderTerms.back}
          </Link>

          <p role="note" className="mt-8 rounded-2xl border border-[#B9DDD5] bg-[#E7F1EE] p-5 text-base leading-8 text-[#274D53]">
            {t.preorderTerms.archiveNotice}
          </p>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.24em] text-[#0F766E]">
            {t.preorderTerms.badge}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-[#002838] sm:text-5xl">
            {t.preorderTerms.title}
          </h1>
          <p className="mt-4 text-sm font-medium text-[#0F766E]">
            {t.preorderTerms.lastUpdated}
          </p>
          {t.preorderTerms.intro ? (
            <p className="mt-5 text-base leading-8 text-[#274D53]">
              {t.preorderTerms.intro}
            </p>
          ) : null}

          <div className="mt-10 space-y-8">
            {t.preorderTerms.sections.map((section) => (
              <article
                key={section.title}
                className="rounded-[1.5rem] border border-[#B9DDD5] bg-[#F4F7F5] p-5 sm:p-6"
              >
                <h2 className="font-display text-2xl font-semibold text-[#002838]">
                  {section.title}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.blocks.map((block, index) => {
                    if (block.items) {
                      return (
                        <ul
                          key={`${section.title}-list-${index}`}
                          className="list-disc space-y-2 pl-5 text-sm leading-7 text-[#274D53] marker:text-[#0F766E]"
                        >
                          {block.items.map((item: string) => (
                            <li key={item}><LegalText text={item} /></li>
                          ))}
                        </ul>
                      );
                    }

                    if (block.type === "quote" && block.text !== undefined) {
                      return (
                        <blockquote
                          key={`${section.title}-quote-${index}`}
                          className="rounded-[1.15rem] border border-[#B9DDD5] bg-white p-4 text-sm leading-7 text-[#274D53]"
                        >
                          <LegalText text={block.text} />
                        </blockquote>
                      );
                    }

                    return (
                      <p
                        key={`${section.title}-paragraph-${index}`}
                        className="text-sm leading-7 text-[#274D53]"
                      >
                        <LegalText text={block.text ?? ""} />
                      </p>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
