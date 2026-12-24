import { Fragment } from "react";
import { useLocale } from "@/lib/i18n-context";
import { localizedPath } from "@/lib/site";

// Link explicit URLs and approved document routes without interpreting HTML.
const documentRoute = "\\/(?:preorder-terms|premium-terms|delete-account|community-rules|safety|privacy|terms)";
const namedLink = new RegExp(`^\\[([^\\]\\n]+)\\]\\((${documentRoute})\\)$`);
const links = new RegExp(
  `(\\[[^\\]\\n]+\\]\\(${documentRoute}\\)|https:\\/\\/[^\\s)]+[^\\s).,;]|(?:support@fishki-med\\.com|rightofwithdrawal@apple\\.com)|${documentRoute}\\b)`,
  "g",
);
const emailAddresses = new Set(["support@fishki-med.com", "rightofwithdrawal@apple.com"]);
const bareDocumentRoute = new RegExp(`^${documentRoute}$`);

export default function LegalText({ text }: { text: string }) {
  const locale = useLocale();

  return text.split(links).map((part, index) => {
    const named = part.match(namedLink);
    const href = emailAddresses.has(part)
      ? `mailto:${part}`
      : part.startsWith("https://") || bareDocumentRoute.test(part)
        ? part
        : named?.[2];

    return href ? (
      <a key={index} href={href.startsWith("/") ? localizedPath(href, locale) : href} className="break-words font-medium text-[#0F766E] underline underline-offset-4">
        {named?.[1] ?? part}
      </a>
    ) : <Fragment key={index}>{part}</Fragment>;
  });
}
