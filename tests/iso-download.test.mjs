import test from "node:test";
import assert from "node:assert/strict";
import {
  VERIFIED_ISO, findLatestIso, isoDownloadUrl, isUsableIso, newestUsableIso,
} from "../app/iso-download.mjs";

// Metadata from the successful ISO build supplied by the project owner.
const run = {
  "id": 50646640917,
  "path": ".github/workflows/iso.yml",
  "head_branch": "main",
  "status": "completed",
  "conclusion": "success",
  "created_at": "2026-12-20T15:53:42Z",
  "updated_at": "2026-12-20T16:11:42Z"
};
const artifact = {
  "id": 17375132246,
  "name": "pers-linux-0.2.0-x86_64.iso",
  "expired": false,
  "expires_at": "2026-12-27T16:09:21Z",
  "archive_download_url": "https://api.github.com/repos/PersOS-Projects/Pers-OS/actions/artifacts/17375132246/zip",
  "workflow_run": {
    "id": 50646640917,
    "repository_id": 1486916071,
    "head_repository_id": 1486916071,
    "head_branch": "main",
    "head_sha": "ec444116b779ef4f366416970d7dd3028c80fd60"
  }
};
const now = Date.parse("2026-12-21T12:00:00Z");
const actualUrl = "https://github.com/PersOS-Projects/Pers-OS/actions/runs/50646640917/artifacts/17375132246";

function api(runs, artifacts, requests = []) {
  return async url => {
    requests.push(url);
    if (url.includes("/actions/runs?")) return Response.json({ workflow_runs: runs });
    const runId = Number(url.match(/\/runs\/(\d+)\/artifacts/)[1]);
    return Response.json({ artifacts: artifacts[runId] ?? [] });
  };
}

test("matches the exact upload-artifact URL printed in ISO Summary", async () => {
  const iso = await findLatestIso({ fetcher: api([run], { [run.id]: [artifact] }), now });
  assert.equal(isoDownloadUrl(iso), actualUrl);
  assert.equal(iso.name, "pers-linux-0.2.0-x86_64.iso");
  assert.notEqual(isoDownloadUrl(iso), artifact.archive_download_url);
});

test("dynamically prefers a newer successful ISO build, not a hardcoded run", async () => {
  const newer = { ...run, id: run.id + 1, created_at: "2026-12-21T08:00:00Z", updated_at: "2026-12-21T09:00:00Z" };
  const newerIso = { ...artifact, id: artifact.id + 1, workflow_run: { id: newer.id }, expires_at: "2026-12-28T09:00:00Z" };
  const requests = [];
  const iso = await findLatestIso({ fetcher: api([run, newer], { [run.id]: [artifact], [newer.id]: [newerIso] }, requests), now });
  assert.equal(iso.runId, newer.id);
  assert.equal(iso.artifactId, newerIso.id);
  assert.equal(requests.length, 2);
});

test("skips failed, running and unrelated builds as well as expired and non-ISO artifacts", async () => {
  const newer = { ...run, id: run.id + 1, created_at: "2026-12-21T08:00:00Z", updated_at: "2026-12-21T09:00:00Z" };
  const failed = { ...newer, id: newer.id + 1, conclusion: "failure" };
  const running = { ...newer, id: newer.id + 2, status: "in_progress", conclusion: null };
  const unrelated = { ...newer, id: newer.id + 3, path: ".github/workflows/test.yml" };
  const requests = [];
  const iso = await findLatestIso({
    fetcher: api([failed, running, unrelated, newer, run], {
      [newer.id]: [
        { ...artifact, expired: true, workflow_run: { id: newer.id } },
        { ...artifact, expires_at: "2026-12-21T10:00:00Z", workflow_run: { id: newer.id } },
        { ...artifact, name: "boot-logs.zip", workflow_run: { id: newer.id } },
      ],
      [run.id]: [artifact],
    }, requests), now,
  });
  assert.equal(isoDownloadUrl(iso), actualUrl);
  assert.equal(requests.length, 3);
});

test("returns no link when a successful build has no available ISO", async () => {
  const iso = await findLatestIso({ fetcher: api([run], { [run.id]: [{ ...artifact, expired: true }] }), now });
  assert.equal(iso, null);
});

test("rate limits reject live lookup so the UI can use its verified fallback", async () => {
  await assert.rejects(findLatestIso({ fetcher: async () => new Response(null, { status: 403 }), now }), /403/);
  assert.equal(isoDownloadUrl(newestUsableIso([null, VERIFIED_ISO], now)), actualUrl);
});

test("the verified snapshot automatically expires and cannot override a newer cached ISO", () => {
  const newer = { ...VERIFIED_ISO, runId: run.id + 1, runCreatedAt: "2026-12-21T08:00:00Z" };
  assert.equal(newestUsableIso([VERIFIED_ISO, newer], now), newer);
  const expiredAt = Date.parse(VERIFIED_ISO.expiresAt);
  assert.equal(isUsableIso(VERIFIED_ISO, expiredAt), false);
  assert.equal(newestUsableIso([VERIFIED_ISO], expiredAt), null);
  assert.equal(isUsableIso({ ...VERIFIED_ISO, artifactId: "123/evil" }, now), false);
});
