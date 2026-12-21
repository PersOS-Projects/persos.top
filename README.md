# Pers OS Website

## Run locally

```sh
bun install
bun run dev
```

Production preview:

```sh
bun run build
bun run start
```

Open http://localhost:3000. Internal links are root-relative, so the same site works on any host or port.

The homepage checks the public GitHub Actions API for the newest successful `iso.yml` workflow on the `main` branch of [PersOS-Projects/Pers-OS](https://github.com/PersOS-Projects/Pers-OS). It constructs the same direct single-file ISO artifact URL that the workflow writes to its ISO Summary, not the REST ZIP endpoint. Both languages refresh the link on page load and every five minutes while visible. Failed builds and expired artifacts are skipped. GitHub requires sign-in for artifact downloads; the ISO expires after seven days. If the API is temporarily unavailable, the button uses the newest unexpired, previously verified link and labels it accordingly. If no link is available, it opens the ISO workflow runs. Set `NEXT_PUBLIC_PERSOS_RELEASE_URL` at build time to override that final fallback URL.

Test the ISO resolver with `bun test tests/iso-download.test.mjs` or `node --test tests/iso-download.test.mjs`.

## Static deployment

The production build exports to `out/`. Deploy that directory with clean URLs and a custom 404 page. For example, on Nginx use these directives within the site's server configuration:

```nginx
location / {
    try_files $uri $uri.html $uri/ =404;
}
error_page 404 /404.html;
```

Languages: `/en` (English) and `/fa` (Persian, RTL). Both languages provide `/features`, `/about`, `/resources`, `/license`, `/oss`, and `/builds` under their language prefix. Existing unprefixed English URLs continue to work. Unknown routes should respond with HTTP 404 and the exported `404.html` page.

## Vercel bot protection

Pers OS uses a static Next.js export and can be deployed on Vercel. Apache and the native Anubis reverse proxy are not needed.

To enable a managed browser challenge before requests reach the website:

1. Open the Pers OS project in the Vercel dashboard.
2. Select Firewall → Configure.
3. Under Bot Management, open Bot Protection.
4. Start with Log to observe legitimate traffic. When ready, switch to Challenge.
5. Review and publish the firewall changes.

This protection is managed by Vercel at its edge, so it covers the deployed pages and assets without changing the app or requiring a redeployment. It cannot be enabled by a client-side CAPTCHA or merely committing a file.

If another CDN or proxy is in front of Vercel, verify that Bot Protection can see the required client signals before enabling Challenge.

See [Vercel Bot Management](https://vercel.com/docs/bot-management) and [Firewall custom rules](https://vercel.com/docs/vercel-firewall/vercel-waf/custom-rules).

## License

The website source code is distributed under the MIT License. See [LICENSE](LICENSE). Third-party software and assets retain their own licenses.
