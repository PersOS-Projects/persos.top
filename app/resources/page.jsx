import { PageHeading, ResourceLinks } from "../sections";

export const metadata = {
  title: "Resources — Pers OS",
  description: "Find documentation, package information, and project links.",
  alternates: { canonical: "/en/resources", languages: { en: "/en/resources", fa: "/fa/resources", "x-default": "/en/resources" } }
};

export default function Page() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="Documentation" title="Resources." description="Find documentation, package information, and project links." />
      <ResourceLinks />
      <div className="section-actions"><a className="button primary" href="/en/wiki">Pers OS Wiki</a><a className="button secondary" href="/en/about">About Pers OS</a></div>
    </section>
  );
}
