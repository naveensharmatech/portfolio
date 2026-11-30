# Contributing

Use Node.js 22.13+ and run `npm ci`. See the
[local setup](README.md#-run-locally) and [customization guide](docs/CUSTOMIZATION.md)
for development commands and content locations.

Submit changes in a focused pull request against `main`. Describe the reason,
what changed, and what you verified. Run lint, the build, content checks, chat
tests, and the Chromium acceptance suite before requesting review. For visual
changes, check both mobile and desktop layouts.

If Vite preview returns HTML from `/api/chat`, use the
[Cloudflare Pages test instructions](docs/DEPLOYMENT.md#ella-chat) to run the
server-side handler. Use the [security policy](SECURITY.md) for private reports.
