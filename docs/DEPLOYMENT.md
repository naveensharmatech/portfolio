# Portfolio Deployment Guide

## Cloudflare Pages Setup

1. Connect `naveensharmatech/portfolio` to Cloudflare Pages using Git integration.
2. Select `main` as the production branch and Vite as the framework preset.
3. Leave the root directory at the repository root.
4. Set build command: `npm run build`.
5. Set build output directory: `dist`.
6. Use Node.js 22.13+ for the current build and lint toolchain.
7. Keep credentials in Cloudflare environment variables, never in source or
   `VITE_*` variables, which are included in browser bundles.

## Auto-Deploy

After reviewing and merging a change into `main`, a connected
Cloudflare Pages project with automatic deployments enabled rebuilds production.
This requires the existing Cloudflare project to be connected; merging alone
does not configure it.

```bash
npm ci
npm run build
npm run preview
```

Feature-branch preview deployments can be enabled in Cloudflare Pages to verify
changes before merging. No Wrangler install or Vite minifier changes are needed.

Use the deployed Git commit SHA as the release identifier. Record that SHA and
the Cloudflare deployment URL when documenting a release or rollback.

## Production Verification

1. Confirm the production deployment succeeded in Cloudflare Pages and corresponds
   to the merged commit.
2. Open https://naveensharma.net and verify the navigation, résumé, project links,
   and contact links.
3. Follow the [mobile and accessibility checklist](../MOBILE_OPTIMIZATION.md),
   including light/dark preferences and keyboard navigation.
4. Check real iOS/Android devices, including landscape orientation and safe areas.
5. If verification fails, use Cloudflare Pages' rollback to the last successful
   production deployment.

## Ella chat

The React UI calls the Cloudflare Pages Function at `/api/chat`. Vite's local
preview serves static files only and does not run this endpoint. Deploy the
repository with Pages Functions, including `functions/` and `data/`, to test it.

Set `GROQ_API_KEY` as a server-side secret separately for preview and production
for live AI replies. Without a working key or when the provider fails, the
endpoint returns saved public profile knowledge; the UI labels that fallback.
Never expose the key through `VITE_*` variables or browser source.

Verify GET `/api/chat` returns JSON, then send a public profile question from
Ella's UI. Check that a reply arrives, the send button recovers, and keyboard
focus returns to the input. Test fallback locally with the Function handler and
no key; do not remove production secrets to simulate failure.

## Repository consistency

Run `npm run check:content` before release. It checks the active page/theme connections, local assets and biography/knowledge invariants. `archive/` is retained history and must not enter `dist/`. Both READMEs use repo-hosted graphics; the profile README is maintained in `naveensharmatech/naveensharmatech`. Animated GIFs work as images on GitHub; CSS, JavaScript and interactive 3D do not execute in a README.

Confirm the preview first. The source ZIP is a snapshot; download a fresh copy after changes merge. Existing historical release records remain evidence for their named commits only.
