export function FeatureCards() {
  return (
    <div className="cards feature-cards">
            <article>
              <span className="card-icon" aria-hidden="true"><img src="/icons/terminal.svg" width="24" height="24" alt="" /></span>
              <h3>Power</h3>
              <p>Shape your system around your workflow. Choose the desktop, tools, and packages you want from the Arch ecosystem.</p>
            </article>
            <article>
              <span className="card-icon" aria-hidden="true"><img src="/icons/shield.svg" width="24" height="24" alt="" /></span>
              <h3>Security</h3>
              <p>Use Pacman to verify package signatures and install available security fixes through regular system updates.</p>
            </article>
            <article>
              <span className="card-icon" aria-hidden="true"><img src="/icons/speed.svg" width="24" height="24" alt="" /></span>
              <h3>Fast</h3>
              <p>Keep your setup lean by choosing a lightweight desktop and running only the services you need.</p>
            </article>
          </div>
  );
}

export function FoundationCards() {
  return (
    <div className="cards">
              <article><span className="card-icon" aria-hidden="true"><img src="/icons/refresh.svg" width="24" height="24" alt="" /></span><h3>Rolling releases</h3><p>Arch publishes updates continuously, so packages move forward without a major-version upgrade cycle.</p></article>
              <article><span className="card-icon" aria-hidden="true"><img src="/icons/package.svg" width="24" height="24" alt="" /></span><h3>Pacman</h3><p>Arch’s package manager installs, removes, and updates software from the command line.</p></article>
              <article><span className="card-icon" aria-hidden="true"><img src="/icons/book.svg" width="24" height="24" alt="" /></span><h3>ArchWiki</h3><p>Read practical documentation on hardware, networking, desktop environments, and Linux administration.</p></article>
            </div>
  );
}

export function ResourceLinks() {
  return (
    <div className="cards resource-cards">
      <article><span className="card-icon" aria-hidden="true"><img src="/icons/book.svg" width="24" height="24" alt="" /></span><h3>ArchWiki</h3><p>Guides, troubleshooting, and documentation for the Arch Linux ecosystem.</p><a className="button secondary" href="https://wiki.archlinux.org/">Open ArchWiki ↗</a></article>
      <article><span className="card-icon" aria-hidden="true"><img src="/icons/package.svg" width="24" height="24" alt="" /></span><h3>Arch packages</h3><p>Find packages, versions, dependencies, and maintainers in the official repositories.</p><a className="button secondary" href="https://archlinux.org/packages/">Search packages ↗</a></article>
      <article><span className="card-icon" aria-hidden="true"><img src="/icons/repository.svg" width="24" height="24" alt="" /></span><h3>Pers OS on GitHub</h3><p>Explore the project and its source code.</p><a className="button secondary" href="https://github.com/PersOS-Projects">View GitHub ↗</a></article>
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
        <p className="eyebrow">Your workspace</p>
        <h2>Designed around you.</h2>
        <p>Make your desktop your own, from the tools you use to the way your windows and applications feel.</p>
        <p className="concept-caption">Concept artwork illustrating a Linux desktop experience.</p>
      </div>
      <img src="/images/pers-workspace.webp?rev=20261223" width="1200" height="675" loading="lazy" decoding="async" alt="Concept illustration of emerald glass Linux desktop windows floating around a terminal." />
    </section>
  );
}
