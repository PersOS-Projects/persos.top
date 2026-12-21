"use client";

import { useState } from "react";

const normalize = value => value.toLocaleLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\u200c/g, " ");

export function WikiSearch({ entries, lang }) {
  const fa = lang === "fa";
  const [query, setQuery] = useState("");
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  const matches = entries.filter(entry => terms.every(term => normalize(entry.search).includes(term)));
  return (
    <>
      <div className="wiki-search">
        <label htmlFor="wiki-search">{fa ? "جست‌وجو در مستندات" : "Search the Wiki"}</label>
        <input id="wiki-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={fa ? "مثلاً Pacman، نصب یا پوسته..." : "Try pacman, install, or themes..."} />
      </div>
      <p className="wiki-count" role="status">{fa ? matches.length.toLocaleString("fa-IR") + " راهنما" : matches.length + (matches.length === 1 ? " guide" : " guides")}</p>
      <div className="wiki-card-grid">
        {matches.map(entry => (
          <a className="wiki-card" data-accent={entry.accent} key={entry.slug} href={"/" + lang + "/wiki/" + entry.slug}>
            <span className="wiki-icon" aria-hidden="true"><img src={"/icons/" + entry.icon + ".svg"} alt="" width="24" height="24" /></span>
            <h2>{entry.title}</h2>
            <p>{entry.description}</p>
            <span className="wiki-card-link">{fa ? "مطالعهٔ راهنما" : "Read guide"}</span>
          </a>
        ))}
      </div>
      {matches.length === 0 && <p className="wiki-empty">{fa ? "راهنمایی پیدا نشد. عبارت دیگری جست‌وجو کنید." : "No matching guides. Try another search."}</p>}
    </>
  );
}

export function CommandBlock({ command, caption, lang }) {
  const fa = lang === "fa";
  const [status, setStatus] = useState("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="wiki-command">
      <div className="wiki-command-header">
        <span>{caption}</span>
        <button type="button" onClick={copy} aria-label={fa ? "کپی دستور: " + caption : "Copy command: " + caption}>
          {status === "copied" ? (fa ? "کپی شد" : "Copied") : (fa ? "کپی" : "Copy")}
        </button>
      </div>
      <pre dir="ltr" tabIndex={0}><code>{command}</code></pre>
      {status === "failed" && <p className="wiki-copy-error" role="status">{fa ? "کپی انجام نشد؛ متن دستور را انتخاب و کپی کنید." : "Copy unavailable. Select the command and copy it manually."}</p>}
      <span className="wiki-sr-only" role="status">{status === "copied" ? (fa ? "دستور کپی شد" : "Command copied") : ""}</span>
    </div>
  );
}
