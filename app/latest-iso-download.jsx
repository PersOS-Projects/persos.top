"use client";

import { useEffect, useState } from "react";

const API = "https://api.github.com";
const REPOSITORY = "PersOS-Projects/Pers-OS";
const RELEASES_URL = `https://github.com/${REPOSITORY}/releases/latest`;

async function githubJson(url) {
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    cache: "no-store",
  });

  if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
  return response.json();
}

async function findLatestIso() {
  const runs = await githubJson(
    `${API}/repos/${REPOSITORY}/actions/runs?branch=main&status=success&per_page=25`,
  );

  for (const run of runs.workflow_runs ?? []) {
    if (run.conclusion !== "success") continue;

    const artifacts = await githubJson(
      `${API}/repos/${REPOSITORY}/actions/runs/${run.id}/artifacts?per_page=100`,
    );
    const iso = (artifacts.artifacts ?? []).find(
      (artifact) => !artifact.expired && artifact.name.toLowerCase().endsWith(".iso"),
    );

    if (iso) {
      return {
        name: iso.name,
        url: `https://github.com/${REPOSITORY}/actions/runs/${run.id}/artifacts/${iso.id}`,
      };
    }
  }

  return null;
}

export default function LatestIsoDownload({ locale = "en", fallbackUrl = RELEASES_URL }) {
  const [latestIso, setLatestIso] = useState(null);
  const isPersian = locale === "fa";

  useEffect(() => {
    let active = true;

    findLatestIso()
      .then((iso) => {
        if (active) setLatestIso(iso);
      })
      .catch(() => {
        if (active) setLatestIso(null);
      });

    return () => {
      active = false;
    };
  }, []);

  const labels = isPersian
    ? {
        download: "دانلود آخرین ISO",
        fallback: "مشاهدهٔ دانلودها",
        latest: "آخرین فایل ISO: ",
        signIn: "دانلودهای Actions به ورود GitHub نیاز دارند و پس از ۷ روز منقضی می‌شوند.",
      }
    : {
        download: "Download latest ISO",
        fallback: "View downloads",
        latest: "Latest ISO: ",
        signIn: "Actions downloads require GitHub sign-in and expire after 7 days.",
      };

  return (
    <>
      <a className="button primary" href={latestIso?.url || fallbackUrl}>{latestIso ? labels.download : labels.fallback}</a>
      {latestIso && (
        <p className="download-note">
          {labels.latest}<bdi>{latestIso.name}</bdi>. {labels.signIn}
        </p>
      )}
    </>
  );
}
