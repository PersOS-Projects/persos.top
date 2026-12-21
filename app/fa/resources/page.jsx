import { PageHeading, ResourceLinks } from "../../persian-sections";

export const metadata = {
  title: "منابع — Pers OS",
  description: "مستندات و منابع پروژه.",
  alternates: { canonical: "/fa/resources", languages: { en: "/en/resources", fa: "/fa/resources", "x-default": "/en/resources" } }
};

export default function Page() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="مستندات" title="منابع." description="مستندات، اطلاعات بسته‌ها و لینک‌های پروژه را پیدا کنید." />
      <ResourceLinks />
      <div className="section-actions"><a className="button primary" href="/fa/wiki">ویکی پرس او‌اس</a><a className="button secondary" href="/fa/about">دربارهٔ پرس او‌اس</a></div>
    </section>
  );
}
