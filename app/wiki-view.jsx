import { notFound } from "next/navigation";
import { guides, findGuide, wikiSlugs } from "./wiki-data";
import { CommandBlock, WikiSearch } from "./wiki-controls";

const localized = (value, lang) => typeof value === "string" ? value : value[lang];
const topicPath = (lang, slug = "") => "/" + lang + "/wiki" + (slug ? "/" + slug : "");

export function wikiParams() {
  return wikiSlugs.map(topic => ({ topic }));
}

export function wikiMetadata(lang, slug = "") {
  const fa = lang === "fa";
  const guide = slug ? findGuide(slug) : null;
  if (slug && !guide) return {};
  return {
    title: (guide ? guide.title[lang] + " — " : "") + (fa ? "ویکی — Pers OS" : "Wiki — Pers OS"),
    description: guide ? guide.description[lang] : (fa ? "راهنمای نصب، بسته‌ها، پوسته‌ها و توسعهٔ پرس او‌اس." : "Installation, packages, desktop customization and development guides for Pers OS."),
    alternates: {
      canonical: topicPath(lang, slug),
      languages: { en: topicPath("en", slug), fa: topicPath("fa", slug), "x-default": topicPath("en", slug) }
    }
  };
}

export function WikiHome({ lang }) {
  const fa = lang === "fa";
  const entries = guides.map(guide => ({
    slug: guide.slug, accent: guide.accent, icon: guide.icon,
    title: guide.title[lang], description: guide.description[lang],
    search: [guide.slug, guide.title[lang], guide.description[lang], ...guide.sections.flatMap(section => [
      section.title[lang],
      ...section.blocks.flatMap(block => [
        block.text?.[lang], block.warning?.[lang], block.caption?.[lang], block.command,
        ...(block.items?.[lang] || []),
        ...(block.table?.rows.flat().map(cell => localized(cell, lang)) || [])
      ])
    ])].filter(Boolean).join(" ")
  }));
  return (
    <section className="shell wiki-page" aria-labelledby="wiki-title">
      <div className="wiki-hero">
        <div>
          <h1 id="wiki-title">{fa ? "ویکی پرس او‌اس" : "Pers OS Wiki"}</h1>
          <p>{fa ? "راهنماهای کاربردی برای نصب، نگهداری، شخصی‌سازی و توسعهٔ سیستم شما." : "Practical guides for installing, maintaining, customizing and developing your system."}</p>
        </div>
        <img src="/icons/book.svg" width="72" height="72" alt="" aria-hidden="true" />
      </div>
      <WikiSearch entries={entries} lang={lang} />
    </section>
  );
}

function GuideBlock({ block, lang }) {
  if (block.text) return <p>{block.text[lang]}</p>;
  if (block.warning) return <aside className="wiki-note"><strong>{lang === "fa" ? "نکتهٔ مهم" : "Important"}</strong><p>{block.warning[lang]}</p></aside>;
  if (block.items) return <ol className="wiki-steps">{block.items[lang].map((item, index) => <li key={index}>{item}</li>)}</ol>;
  if (block.command) return <CommandBlock lang={lang} command={block.command} caption={block.caption[lang]} />;
  if (block.table) return (
    <div className="wiki-table-wrap" tabIndex={0} role="region" aria-label={lang === "fa" ? "جدول اطلاعات" : "Reference table"}>
      <table className="wiki-table">
        <thead><tr>{block.table.headers[lang].map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
        <tbody>{block.table.rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}><bdi>{localized(cell, lang)}</bdi></td>)}</tr>)}</tbody>
      </table>
    </div>
  );
  return null;
}

export function WikiArticle({ lang, slug }) {
  const guide = findGuide(slug);
  if (!guide) notFound();
  const fa = lang === "fa";
  const index = guides.indexOf(guide);
  const previous = guides[index - 1];
  const next = guides[index + 1];

  return (
    <section className="shell wiki-page wiki-article-page">
      <nav className="wiki-breadcrumb" aria-label={fa ? "مسیر صفحه" : "Breadcrumb"}>
        <a href={topicPath(lang)}>{fa ? "ویکی" : "Wiki"}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{guide.title[lang]}</span>
      </nav>
      <div className="wiki-layout">
        <aside className="wiki-sidebar">
          <nav aria-label={fa ? "راهنماهای ویکی" : "Wiki guides"}>
            <h2>{fa ? "راهنماها" : "Guides"}</h2>
            {guides.map(item => (
              <a key={item.slug} href={topicPath(lang, item.slug)} aria-current={item.slug === slug ? "page" : undefined}>
                <img src={"/icons/" + item.icon + ".svg"} alt="" width="19" height="19" />
                <span>{item.title[lang]}</span>
              </a>
            ))}
          </nav>
        </aside>
        <article className="wiki-document">
          <header className="wiki-document-header" data-accent={guide.accent}>
            <span className="wiki-icon" aria-hidden="true"><img src={"/icons/" + guide.icon + ".svg"} alt="" width="24" height="24" /></span>
            <h1>{guide.title[lang]}</h1>
            <p>{guide.description[lang]}</p>
          </header>
          <nav className="wiki-toc" aria-label={fa ? "فهرست مطالب" : "On this page"}>
            <h2>{fa ? "در این صفحه" : "On this page"}</h2>
            <ul>{guide.sections.map(part => <li key={part.id}><a href={"#" + part.id}>{part.title[lang]}</a></li>)}</ul>
          </nav>
          {guide.sections.map(part => (
            <section id={part.id} className="wiki-section" key={part.id}>
              <h2>{part.title[lang]}</h2>
              {part.blocks.map((block, index) => <GuideBlock key={index} block={block} lang={lang} />)}
            </section>
          ))}
          <section className="wiki-section wiki-references" aria-labelledby="wiki-references">
            <h2 id="wiki-references">{fa ? "مستندات و منابع بیشتر" : "Further reading"}</h2>
            <ul>{guide.links.map(item => <li key={item.href}><a href={item.href}>{item.label[lang]}</a></li>)}</ul>
          </section>
          <nav className="wiki-pagination" aria-label={fa ? "راهنماهای مجاور" : "Adjacent guides"}>
            {previous ? <a href={topicPath(lang, previous.slug)}><small>{fa ? "راهنمای قبلی" : "Previous guide"}</small>{previous.title[lang]}</a> : <a href={topicPath(lang)}>{fa ? "همهٔ راهنماها" : "All guides"}</a>}
            {next && <a href={topicPath(lang, next.slug)}><small>{fa ? "راهنمای بعدی" : "Next guide"}</small>{next.title[lang]}</a>}
          </nav>
        </article>
      </div>
    </section>
  );
}
