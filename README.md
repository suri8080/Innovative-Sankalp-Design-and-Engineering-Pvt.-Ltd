# Innovative Sankalp Design & Engineering — Website

Company website for **innovativesankalp.com.np**, built with [Astro](https://astro.build).
It's a fast static site now, and it can grow later (client login, dashboards, file sharing) without a rebuild.

## Where to edit things

**Text, photos, services, portfolio, FAQ, blog and company details** are edited in your admin, not in these files:
https://api.innovativesankalp.com.np/admin/website (or http://127.0.0.1:3000/admin/website while testing). Click **Publish** there to update the live site.

Only design and layout live in these files:

| What | File |
| --- | --- |
| Colours and fonts | `src/styles/global.css` (top of file) |
| Header and footer layout | `src/layouts/Base.astro` |
| Page layouts | `src/pages/*.astro` |
| Menu items, server address, upload limits | `src/data/site.js` |
| Logo, favicon, NDA PDF | `public/` folder |
| Saved copy of the content (used if the server is offline during a build) | `src/data/content.json`, updated automatically by `npm run build` |

## Run it on your computer

Open this folder in VS Code, then open the terminal (Terminal → New Terminal) and run:

```
npm install
npm run dev
```

Open http://localhost:4321 in your browser. Every time you save a file, the page updates. With your server running (`docker compose up -d`), edits you save in the admin show up when you refresh.

## Put it live (Cloudflare Pages)

1. Push this folder to GitHub (GitHub Desktop → Commit → Push).
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → choose this repo.
3. Framework preset: **Astro**. Build command: `npm run build`. Output folder: `dist`.
4. Deploy. You get a free `*.pages.dev` address straight away.
5. Custom domains → add `innovativesankalp.com.np` and follow the DNS steps.

After that, every push to GitHub updates the live site automatically.

## Before launch: to-do

- [ ] Set up the server (see the `isde-server` README) so `https://api.innovativesankalp.com.np` is running. The contact form, client portal and content all come from it.
- [ ] Connect the Publish button (`CF_DEPLOY_HOOK` in the server's `.env`).
- [ ] In Admin → Website → Company details: confirm the email, working hours, and LinkedIn/Upwork/booking links.
- [ ] In Admin → Website → About page: upload your founder photo.
- [ ] In Admin → Website → Portfolio: add NDA-safe project images.
- [ ] Check the promises on the site match how you work: "reply within one working day", invoicing in USD/AUD by bank transfer, ASME Y14.5 for GD&T.
