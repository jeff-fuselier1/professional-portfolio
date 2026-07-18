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

The static production site is generated in `dist/`. The contact endpoint in `functions/` is designed for Cloudflare Pages.

## Contact form configuration

The contact form validates every submission with Cloudflare Turnstile and sends mail through a restricted Cloudflare Email binding. The destination address is stored only as a Cloudflare secret.

1. In **Cloudflare → Turnstile**, create a Managed widget for:
   - `jeff-fuselier.com`
   - `www.jeff-fuselier.com`
2. In the Pages project, add:
   - Build variable: `PUBLIC_TURNSTILE_SITE_KEY`
   - Secret: `TURNSTILE_SECRET_KEY`
   - Secret: `CONTACT_TO_EMAIL` (the verified destination inbox)
   - Secret: `CONTACT_FROM_EMAIL` (for example, `portfolio@jeff-fuselier.com`)
3. Enable **Email Routing** for `jeff-fuselier.com` and verify the destination inbox.
4. Deploy. The `EMAIL` send binding is declared in `wrangler.jsonc`.

Turnstile is verified server-side by `/api/contact`; the browser widget alone is never trusted. The endpoint also validates input lengths, checks the Turnstile action and hostname, and includes a honeypot field.

## Domain setup

After choosing a host:

1. Add `jeff-fuselier.com` as the production custom domain.
2. Replace the current LinkedIn redirect with the DNS records supplied by the host.
3. Add `www.jeff-fuselier.com` and redirect it to the apex domain.
4. Confirm HTTPS is active.
5. Submit `https://jeff-fuselier.com/sitemap-index.xml` to Google Search Console.

## Technology

- [Astro](https://astro.build)
- Static HTML and CSS with a Cloudflare Pages contact function
- Cloudflare Turnstile and Email Routing
- Schema.org `Person` structured data
- Automatic XML sitemap

## Repository

This repository contains the public source for the portfolio website. It does not contain source code for Dev Tools Suite or any other proprietary application.
