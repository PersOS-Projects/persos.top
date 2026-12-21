// The ISO workflow writes upload-artifact's artifact-url to GITHUB_STEP_SUMMARY.
// Reconstruct that URL from the public Actions metadata, not the REST /zip URL.
const REPOSITORY = "PersOS-Projects/Pers-OS";
const API = "https://api.github.com/repos/" + REPOSITORY;
const WORKFLOW_PATH = ".github/workflows/iso.yml";

export const ISO_BUILDS_URL = "https://github.com/" + REPOSITORY + "/actions/workflows/iso.yml";

// Verified in run #65's upload log. Only used if the live lookup fails,
// and never after the artifact expiry. Future successful builds are discovered
// automatically, so updating this snapshot is not required.
export const VERIFIED_ISO = Object.freeze({
  "runId": 50646640917,
  "artifactId": 17375132246,
  "name": "pers-linux-0.2.0-x86_64.iso",
  "runCreatedAt": "2026-12-20T15:53:42Z",
  "expiresAt": "2026-12-27T16:09:21Z"
});

export function isUsableIso(iso, now = Date.now()) {
  return Boolean(iso &&
    Number.isSafeInteger(iso.runId) && iso.runId > 0 &&
    Number.isSafeInteger(iso.artifactId) && iso.artifactId > 0 &&
    typeof iso.name === "string" && /\.iso$/i.test(iso.name) &&
    Number.isFinite(Date.parse(iso.runCreatedAt)) &&
    Date.parse(iso.expiresAt) > now);
}

export function isoDownloadUrl(iso) {
  return "https://github.com/" + REPOSITORY + "/actions/runs/" +
    iso.runId + "/artifacts/" + iso.artifactId;
}

export function newestUsableIso(candidates, now = Date.now()) {
  return candidates.filter(iso => isUsableIso(iso, now))
    .sort((a, b) => Date.parse(b.runCreatedAt) - Date.parse(a.runCreatedAt))[0] ?? null;
}

async function githubJson(url, fetcher, signal) {
  // Public metadata needs no token. Avoid custom headers that require a CORS preflight.
  const response = await fetcher(url, {
    headers: { Accept: "application/vnd.github+json" },
    cache: "no-store",
    signal,
  });

  if (response.status === 404) return null;
  if (!response.ok) throw new Error("GitHub API returned " + response.status);
  return response.json();
}

export async function findLatestIso({ fetcher = fetch, signal, now = Date.now() } = {}) {
  const runs = await githubJson(
    API + "/actions/runs?branch=main&status=success&per_page=25", fetcher, signal,
  );
  if (!Array.isArray(runs?.workflow_runs)) throw new Error("GitHub runs unavailable");

  const successful = runs.workflow_runs.filter(run =>
    run.path === WORKFLOW_PATH && run.head_branch === "main" &&
    run.status === "completed" && run.conclusion === "success" &&
    Number.isSafeInteger(run.id) && run.id > 0 && Number.isFinite(Date.parse(run.created_at))
  ).sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));

  for (const run of successful) {
    // ISO artifacts are retained for seven days after upload. An older
    // completed run cannot have a live artifact under the current workflow.
    if (Date.parse(run.updated_at) <= now - 7 * 24 * 60 * 60 * 1000) continue;

    const result = await githubJson(
      API + "/actions/runs/" + run.id + "/artifacts?per_page=100", fetcher, signal,
    );
    // A run/artifact can be deleted in between the two API requests.
    if (result === null) continue;
    if (!Array.isArray(result.artifacts)) throw new Error("GitHub artifacts unavailable");

    const iso = result.artifacts
      .filter(artifact => artifact.expired === false &&
        (!artifact.workflow_run || artifact.workflow_run.id === run.id))
      .map(artifact => ({
        runId: run.id,
        artifactId: artifact.id,
        name: artifact.name,
        runCreatedAt: run.created_at,
        expiresAt: artifact.expires_at,
      }))
      .find(candidate => isUsableIso(candidate, now));

    if (iso) return iso;
  }

  return null;
}
