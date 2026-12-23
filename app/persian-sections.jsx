export function FeatureCards() {
  return (
    <div className="cards feature-cards">
            <article>
              <span className="card-icon" aria-hidden="true"><img src="/icons/terminal.svg" width="24" height="24" alt="" /></span>
              <h3>قدرت و انعطاف‌پذیری</h3>
              <p>سیستم را مطابق شیوهٔ کارتان بسازید؛ میزکار، ابزارها و بسته‌های دلخواه را از اکوسیستم آرچ انتخاب کنید.</p>
            </article>
            <article>
              <span className="card-icon" aria-hidden="true"><img src="/icons/shield.svg" width="24" height="24" alt="" /></span>
              <h3>امنیت</h3>
              <p>با Pacman امضای بسته‌ها را بررسی کنید و اصلاحات امنیتی موجود را از طریق به‌روزرسانی منظم سیستم دریافت کنید.</p>
            </article>
            <article>
              <span className="card-icon" aria-hidden="true"><img src="/icons/speed.svg" width="24" height="24" alt="" /></span>
              <h3>سرعت</h3>
              <p>با انتخاب میزکار سبک و اجرای سرویس‌های موردنیاز، سیستم خود را سبک نگه دارید.</p>
            </article>
          </div>
  );
}

export function FoundationCards() {
  return (
    <div className="cards">
              <article><span className="card-icon" aria-hidden="true"><img src="/icons/refresh.svg" width="24" height="24" alt="" /></span><h3>انتشار غلتان</h3><p>آرچ به‌روزرسانی‌ها را پیوسته منتشر می‌کند، بنابراین بسته‌ها بدون چرخهٔ ارتقای نسخهٔ اصلی به‌روز می‌شوند.</p></article>
              <article><span className="card-icon" aria-hidden="true"><img src="/icons/package.svg" width="24" height="24" alt="" /></span><h3>Pacman</h3><p>مدیر بستهٔ آرچ نرم‌افزارها را از خط فرمان نصب، حذف و به‌روز می‌کند.</p></article>
              <article><span className="card-icon" aria-hidden="true"><img src="/icons/book.svg" width="24" height="24" alt="" /></span><h3>ArchWiki</h3><p>مستندات کاربردی دربارهٔ سخت‌افزار، شبکه، میزکارها و مدیریت لینوکس را مطالعه کنید.</p></article>
            </div>
  );
}

export function ResourceLinks() {
  return (
    <div className="cards resource-cards">
      <article><span className="card-icon" aria-hidden="true"><img src="/icons/book.svg" width="24" height="24" alt="" /></span><h3>ArchWiki</h3><p>راهنماها، عیب‌یابی و مستندات اکوسیستم آرچ لینوکس.</p><a className="button secondary" href="https://wiki.archlinux.org/">باز کردن آرچ‌ویکی ↗</a></article>
      <article><span className="card-icon" aria-hidden="true"><img src="/icons/package.svg" width="24" height="24" alt="" /></span><h3>بسته‌های آرچ</h3><p>بسته‌ها، نسخه‌ها، وابستگی‌ها و نگه‌دارندگان را در مخازن رسمی پیدا کنید.</p><a className="button secondary" href="https://archlinux.org/packages/">جست‌وجوی بسته‌ها ↗</a></article>
      <article><span className="card-icon" aria-hidden="true"><img src="/icons/repository.svg" width="24" height="24" alt="" /></span><h3>پرس او‌اس در گیت‌هاب</h3><p>با پروژه و کد منبع آن آشنا شوید.</p><a className="button secondary" href="https://github.com/PersOS-Projects">مشاهدهٔ گیت‌هاب ↗</a></article>
    </div>
  );
}

export function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="intro">{description}</p>
    </div>
  );
}

export function WorkspaceVisual() {
  return (
    <section className="workspace-visual">
      <div className="workspace-copy">
        <p className="eyebrow">محیط کار شما</p>
        <h2>طراحی‌شده برای شما.</h2>
        <p>میزکارتان را از ابزارهایی که استفاده می‌کنید تا ظاهر پنجره‌ها و برنامه‌ها، شخصی‌سازی کنید.</p>
        <p className="concept-caption">طرح مفهومی میزکار پرس او‌اس.</p>
      </div>
      <img src="/images/pers-workspace-feature.webp" width="1659" height="948" loading="lazy" decoding="async" alt="طرح مفهومی نشان پرس او‌اس میان پنجره‌ها و ابزارهای سبزرنگ میزکار." />
    </section>
  );
}
