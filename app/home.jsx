import LatestIsoDownload from "./latest-iso-download";
import TypeTitle from "./type-title";

const fallbackUrl = process.env.NEXT_PUBLIC_PERSOS_RELEASE_URL || "https://github.com/PersOS-Projects/Pers-OS/actions/workflows/iso.yml";

const copy = {
  en: {
    distribution: "An Arch Linux distribution",
    title: <>PersOS <em>Released!</em></>,
    intro: "Build your Linux system the way you want, with your choice of desktop and the flexibility of Arch Linux.",
    explore: "Explore features",
    features: [
      ["Desktop freedom", "Choose KDE Plasma, GNOME, Hyprland (Soon), XFCE, or COSMIC."],
      ["Rolling updates", "Get continuously updated packages from the Arch ecosystem."],
      ["Make it personal", "Install the tools you need and customize your system around the way you work."],
    ],
  },
  fa: {
    distribution: "توزیع لینوکس بر پایهٔ آرچ",
    title: <>پرس او‌اس <em>منتشر شد!</em></>,
    intro: "با میزکار دلخواهتان و انعطاف‌پذیری آرچ لینوکس، سیستم خود را همان‌طور که می‌خواهید بسازید.",
    explore: "مشاهدهٔ ویژگی‌ها",
    features: [
      ["آزادی انتخاب میزکار", <>از میان <bdi>KDE Plasma</bdi>، <bdi>GNOME</bdi>، <bdi>Hyprland</bdi> (به‌زودی)، <bdi>XFCE</bdi> و <bdi>COSMIC</bdi> انتخاب کنید.</>],
      ["به‌روزرسانی غلتان", "بسته‌های به‌روز را به‌طور پیوسته از اکوسیستم آرچ دریافت کنید."],
      ["شخصی‌سازی", "ابزارهای دلخواهتان را نصب کنید و سیستم را مطابق شیوهٔ کارتان تغییر دهید."],
    ],
  },
};

const featureIcons = ["desktop", "refresh", "settings"];

export default function Home({ locale = "en" }) {
  const { distribution, title, intro, explore, features } = copy[locale];

  return (
    <>
      <section className="shell release-hero" aria-labelledby="release-title">
        <div className="release-hero-copy">
          <p className="eyebrow"><span aria-hidden="true" />{distribution}</p>
          <h1 id="release-title">{title}</h1>
          <p className="intro">{intro}</p>
          <div className="actions">
            <LatestIsoDownload locale={locale} fallbackUrl={fallbackUrl} />
            <a className="button secondary" href={`/${locale}/features`}>{explore}</a>
          </div>
        </div>
        <div className="release-hero-art" aria-hidden="true">
          <img src="/pers-os-peak.png" width="640" height="640" alt="" fetchPriority="high" />
        </div>
      </section>

      <section className="shell home-features" aria-labelledby="home-features-title">
        {locale === "fa" ? <h2 id="home-features-title">لینوکس را از آن خود کن.</h2> : <TypeTitle />}
        <div className="home-feature-grid">
          {features.map(([heading, description], index) => (
            <article key={featureIcons[index]}>
              <span className="card-icon" aria-hidden="true">
                <img src={`/icons/${featureIcons[index]}.svg`} width="24" height="24" alt="" />
              </span>
              <h3>{heading}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
