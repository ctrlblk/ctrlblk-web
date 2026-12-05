# CtrlBlk Web

This is the code behind [ctrblk.com](https://ctrlblk.com), the homepage for [CtrlBlk](https://github.com/ctrlblk/ctrlblk).

## Build CtrlBlk Web

Prerequisites:

- [nodejs](https://nodejs.org/en) 24.22.3, as pinned in [`.node-version`](.node-version)
- [npm](https://www.npmjs.com/), the version bundled with that Node.js release

`package.json` asks for Node.js `24.x` in `engines`. Under another major version npm warns (`EBADENGINE`) but installs and builds anyway.

To run CtrlBlk Web locally:

```
$ git clone https://github.com/ctrlblk/ctrlblck-web.git
$ cd ctrblk
$ npm install
$ cp .env.example .env
$ npm run dev
```

To build the page in order to host it somewhere:

```
$ git clone https://github.com/ctrlblk/ctrlblck-web.git
$ cd ctrblk
$ npm install
$ cp .env.example .env
$ npm run build
$ ls .vercel/output
```

Output is placed under `.vercel/output`, in Vercel's Build Output format.

The build needs `PUBLIC_TURNSTILE_SITE_KEY` and `PRIVATE_TURNSTILE_SECRET_KEY`. [`.env.example`](.env.example) holds Cloudflare's Turnstile test keys for local use, and the Vercel project sets the real ones. The environment variables are declared in [`src/env.js`](src/env.js), and the code reads them from `$app/env/public` and `$app/env/private`.

### Vercel

CtrlBlk Web is hosted on [Vercel](https://vercel.com), with [`@sveltejs/adapter-vercel`](https://svelte.dev/docs/kit/adapter-vercel).

- **Project:** import the GitHub repo as a Vercel project. The framework preset is SvelteKit, and the build command is `npm run build`.
- **Production deploys from `main`.** The project's production branch is `main`: merging to `main` deploys production, and every other branch gets a preview deployment.
- **Release mode:** `npm run build` builds in `release` mode when `VERCEL_ENV` is `production`, and in `development` mode otherwise (previews and local builds). Development mode shows the development banner, uses `ctrlblk.dev` email addresses and blocks crawlers in `robots.txt`, which the prerendered route [`src/routes/robots.txt/+server.js`](src/routes/robots.txt/+server.js) builds from `.robots.<mode>.txt`. `VERCEL_ENV` is only set during the build when "Automatically expose System Environment Variables" is on in the project settings. Without it, production builds in development mode.
- **Environment variables:**
  - `PUBLIC_TURNSTILE_SITE_KEY` and `PRIVATE_TURNSTILE_SECRET_KEY`, read at build time. The Preview environment uses Turnstile's test keys, as in [`.env.example`](.env.example).
  - `PRIVATE_MAILCHANNELS_API_KEY`, read at runtime, and optional. The contact form sends email through MailChannels with this key. MailChannels also needs its Domain Lockdown TXT record on each sending domain.
- **Node.js:** Vercel builds with the major version in `engines.node` in `package.json` (`24.x`), not with [`.node-version`](.node-version). Don't override it in the project settings. The functions run on `nodejs24.x`, set in [`vite.config.js`](vite.config.js). Keep the three in step when moving to a new major version.

## About

- [GPLv3 license](LICENSE.txt)
- [Privacy Policy](https://ctrlblk.com/privacy)

## Acknowledgements

CtrlBlk Web makes use of the following open source projects:

- [nodejs](https://nodejs.org/en)
- [npm](https://www.npmjs.com/)
- Various others, see [package.json](package.json)
