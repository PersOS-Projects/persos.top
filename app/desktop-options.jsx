const desktops = ["KDE Plasma", "GNOME", "Hyprland", "XFCE", "COSMIC"];
const loginManagers = ["Plasma Login Manager", "SDDM", "GDM", "COSMIC Greeter"];

export default function DesktopOptions({ language = "en" }) {
  const fa = language === "fa";

  return (
    <section className="desktop-options" aria-labelledby="desktop-options-title">
      <h2 id="desktop-options-title">{fa ? "میزکار و مدیر ورود" : "Desktops and login managers"}</h2>
      <p className="section-intro">
        {fa ? "میزکار و مدیر ورود را هنگام نصب پرس او‌اس انتخاب کنید." : "Choose a desktop and login manager during Pers OS installation."}
      </p>
      <div className="desktop-option-grid">
        <article className="desktop-option-panel">
          <h3><img src="/icons/desktop.svg" width="24" height="24" alt="" />{fa ? "میزکارها" : "Desktops"}</h3>
          <ul>
            {desktops.map((name) => (
              <li key={name}>
                <bdi lang="en">{name}</bdi>
                {name === "Hyprland" && <span className="desktop-soon">{fa ? "به‌زودی" : "Soon"}</span>}
              </li>
            ))}
          </ul>
        </article>
        <article className="desktop-option-panel">
          <h3><img src="/icons/shield.svg" width="24" height="24" alt="" />{fa ? "مدیرهای ورود" : "Login managers"}</h3>
          <ul>
            {loginManagers.map((name) => <li key={name}><bdi lang="en">{name}</bdi></li>)}
          </ul>
        </article>
      </div>
    </section>
  );
}
