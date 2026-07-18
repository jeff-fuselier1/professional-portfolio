# Jeff Fuselier — Professional Portfolio

Source for [jeff-fuselier.com](https://jeff-fuselier.com), the professional portfolio of Jeff Fuselier, a technical product leader focused on platform strategy, AI, enterprise SaaS, APIs, integrations, and developer experience.

## Featured project

[Dev Tools Suite](https://devutilities.net) is a privacy-first suite of browser-based developer tools for formatting, validating, converting, generating, and inspecting data.

## Local development

```sh
npm install
npm run dev
```

The development server runs at `http://localhost:4321`.

## Production build

```sh
npm run build
npm run preview
```

The static production site is generated in `dist/`.

## Cloudflare Pages

Connect this repository to a Cloudflare Pages project with:

- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

No Wrangler configuration, Worker, bindings, or environment variables are required.

## Domain setup

After choosing a host:

1. Add `jeff-fuselier.com` as the production custom domain.
2. Replace the current LinkedIn redirect with the DNS records supplied by the host.
3. Add `www.jeff-fuselier.com` and redirect it to the apex domain.
4. Confirm HTTPS is active.
5. Submit `https://jeff-fuselier.com/sitemap-index.xml` to Google Search Console.

## Technology

- [Astro](https://astro.build)
- Static HTML and CSS
- Schema.org `Person` structured data
- Automatic XML sitemap

## Repository

This repository contains the public source for the portfolio website. It does not contain source code for Dev Tools Suite or any other proprietary application.
