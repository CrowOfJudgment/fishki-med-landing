import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import { siteRequest } from "@/lib/site-request";

export default async function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { android } = await siteRequest();
  return (
    <>
      <Header android={android} />
      <main className="grow pt-16 sm:pt-24 lg:pt-28">{children}</main>
      <Footer border={true} />
    </>
  );
}
