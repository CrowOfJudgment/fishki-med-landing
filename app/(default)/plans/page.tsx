import Link from "next/link";
import PlatformActions from "@/components/platform-actions";
import { type Messages } from "@/lib/i18n";
import { currentPlans } from "@/lib/current-plans";
import { localizedPath } from "@/lib/site";
import { siteRequest } from "@/lib/site-request";

export default async function PlansPage({ searchParams }: {
  searchParams: Promise<{ from?: string | string[] }>;
}) {
  const { locale, platform } = await siteRequest();
  const { messages: { premium: copy }, scope } = await currentPlans(locale);
  const { from } = await searchParams;
  const returnSection = from === "faq" ? "#faq-premium" : "#premium";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <Link href={`${localizedPath("/", locale)}${returnSection}`}
        className="inline-flex min-h-11 items-center text-sm font-semibold text-[#0F766E] underline underline-offset-2">
        {copy.back}
      </Link>
      <header className="pb-1 pt-3 text-center">
        <h1 className="display">{copy.comparePlans}</h1>
        <p className="mt-1.5 text-sm text-[#274D53]">{copy.description}</p>
      </header>
      <div className="mt-4 grid gap-4">
        {copy.sections.map((group) => (
          <section key={group.title} className="rounded-[22px] bg-white p-[18px]">
            <h2 className="mb-3 text-lg font-bold text-[#002838]">{group.title}</h2>
            <PlanComparisonTable copy={copy} group={group} />
          </section>
        ))}
      </div>
      <p className="mt-5 text-sm text-[#274D53]">{scope ?? copy.summary.paid}</p>
      <div className="plan-actions mt-12 text-center">
        <h2 className="mb-5 text-2xl font-semibold">{copy.title}</h2>
        <PlatformActions platform={platform} section="plans" />
      </div>
    </div>
  );
}

function PlanComparisonTable({ group, copy }: {
  group: { title: string; rows: string[][] };
  copy: Pick<Messages["premium"], "feature" | "fullAccess" | "unavailable">;
}) {
  const { feature, fullAccess, unavailable } = copy;

  return (
    <table className="w-full table-fixed border-separate border-spacing-x-1 border-spacing-y-1 text-[13px] leading-5 sm:border-spacing-x-2 sm:text-sm">
      <caption className="sr-only">{group.title}</caption>
      <colgroup>
        <col className="w-2/5" />
        <col className="w-[30%]" />
        <col className="w-[30%]" />
      </colgroup>
      <thead>
        <tr className="text-xs font-bold">
          <th scope="col" className="py-3 text-left text-[#002838]">{feature}</th>
          <th scope="col" className="py-3 text-[#002838]">Free</th>
          <th scope="col" className="py-3 text-[#805C16]">✦ Premium</th>
        </tr>
      </thead>
      <tbody>
        {group.rows.map(([name, free, paid]) => (
          <tr key={name}>
            <th scope="row" className="whitespace-pre-line py-3 text-left font-semibold text-[#002838] [overflow-wrap:anywhere]">
              {name}
            </th>
            <td className="rounded-lg bg-[#F0F1F2] px-1 py-3 text-center font-semibold text-[#002838] [overflow-wrap:anywhere] sm:px-2">
              {free === "—" ? (
                <><span aria-hidden="true" className="text-lg font-black text-[#A8322D]">✖︎</span><span className="sr-only">{unavailable}</span></>
              ) : free === fullAccess ? (
                <><span aria-hidden="true">✓</span><span className="sr-only">{fullAccess}</span></>
              ) : free}
            </td>
            <td className="rounded-lg bg-[#F7EAC8] px-1 py-3 text-center font-semibold text-[#805C16] [overflow-wrap:anywhere] sm:px-2">
              {paid === fullAccess ? (
                <><span aria-hidden="true" className="font-black text-[#0F766E]">✔︎</span><span className="sr-only">{fullAccess}</span></>
              ) : paid}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
