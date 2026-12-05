# GridSift official website

A responsive, static three-page website for GridSift, designed to visually align with The Last Commit website.

## Pages
- `index.html` — product landing page with interactive popup preview
- `about.html` — product background and principles
- `support.html` — support contact and The Last Commit links

## Before publishing
1. Open `site-config.js`.
2. Replace `REPLACE_WITH_YOUR_SUPPORT_EMAIL` with the real support inbox.
3. Replace the community, GitHub, and Chrome Web Store URL placeholders with the real links. The store link can be added after the extension is published.
4. Confirm the main website URL in `site-config.js`.
5. Test all pages locally, including mobile width and all navigation links.

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Deploy
This is a plain static site. Upload the contents of this folder to a static host such as Vercel, Netlify, or Cloudflare Pages. Configure the custom domain `gridsift.thelastcommit.xyz` at your hosting provider and add the required DNS record at your domain DNS provider.

No build step or backend is required.
