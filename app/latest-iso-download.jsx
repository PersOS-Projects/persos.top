"use client";

import { useEffect, useState } from "react";
import {
  ISO_BUILDS_URL, VERIFIED_ISO, findLatestIso, isUsableIso,
  isoDownloadUrl, newestUsableIso,
} from "./iso-download.mjs";

const CACHE_KEY = "persos.latest-iso.v1";
const REFRESH_INTERVAL = 5 * 60 * 1000;

function readCachedIso() {
  try {
    const value = localStorage.getItem(CACHE_KEY);
    // undefined means no verified lookup yet; null means GitHub confirmed no ISO.
    return value === null ? undefined : JSON.parse(value);
  } catch {
    return undefined;
  }
}

function cacheIso(iso) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(iso));
  } catch {
    // Storage can be disabled; the download still works without it.
  }
}

export default function LatestIsoDownload({ locale = "en", fallbackUrl = ISO_BUILDS_URL }) {
  const [result, setResult] = useState({ phase: "checking", iso: null });
  const isPersian = locale === "fa";

  useEffect(() => {
    let active = true;
    let pending = null;
    let lastChecked = 0;

    async function refresh() {
      if (!active || pending) return;
      const controller = new AbortController();
      pending = controller;
      const timeout = setTimeout(() => controller.abort(), 8000);
      setResult({ phase: "checking", iso: null });

      try {
        const iso = await findLatestIso({ signal: controller.signal });
        if (!active) return;
        cacheIso(iso);
        setResult({ phase: iso ? "ready" : "unavailable", iso });
      } catch {
        if (!active) return;
        const cached = readCachedIso();
        const iso = cached === null ? null : newestUsableIso([cached, VERIFIED_ISO]);
        setResult({ phase: iso ? "cached" : "unavailable", iso });
      } finally {
        clearTimeout(timeout);
        pending = null;
        lastChecked = Date.now();
      }
    }

    function refreshWhenVisible() {
      if (!document.hidden && Date.now() - lastChecked >= REFRESH_INTERVAL) refresh();
    }

    refresh();
    const timer = setInterval(refreshWhenVisible, REFRESH_INTERVAL);
    document.addEventListener("visibilitychange", refreshWhenVisible);

    return () => {
      active = false;
      pending?.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, []);

  const labels = isPersian
    ? {
        checking: "در حال یافتن آخرین ISO…",
        download: "دانلود آخرین ISO",
        cached: "دانلود آخرین ISO تأییدشده",
        fallback: "مشاهدهٔ بیلدهای ISO",
        latest: "فایل ISO: ",
        cachedNote: "به‌روزرسانی مستقیم از GitHub ممکن نبود. از آخرین لینک تأییدشده استفاده می‌شود.",
        unavailable: "در حال حاضر لینک مستقیم معتبری پیدا نشد. بیلدهای GitHub را بررسی کنید.",
        signIn: "دانلود فایل ISO از Actions نیازمند ورود به GitHub است.",
      }
    : {
        checking: "Finding latest ISO…",
        download: "Download latest ISO",
        cached: "Download last verified ISO",
        fallback: "View ISO builds",
        latest: "ISO file: ",
        cachedNote: "GitHub could not be refreshed. Using the last verified download link.",
        unavailable: "No active ISO link found. Check the GitHub builds.",
        signIn: "GitHub sign-in is required to download the Actions ISO.",
      };

  const checking = result.phase === "checking";
  const iso = result.iso;
  const href = iso ? isoDownloadUrl(iso) : fallbackUrl;
  const label = checking ? labels.checking : iso
    ? (result.phase === "cached" ? labels.cached : labels.download)
    : labels.fallback;

  function handleClick(event) {
    if (checking) {
      event.preventDefault();
    } else if (iso && !isUsableIso(iso)) {
      // The visitor may have left this tab open until the artifact expired.
      event.preventDefault();
      window.location.assign(fallbackUrl);
    }
  }

  return (
    <>
      <a className="button primary iso-download" href={href} aria-disabled={checking || undefined}
        aria-busy={checking} onClick={handleClick}>{label}</a>
      <p className="download-note" role="status" aria-live="polite">
        {iso ? <>{labels.latest}<bdi>{iso.name}</bdi>. {labels.signIn} {result.phase === "cached" && labels.cachedNote}</>
          : !checking ? labels.unavailable : null}
      </p>
    </>
  );
}
