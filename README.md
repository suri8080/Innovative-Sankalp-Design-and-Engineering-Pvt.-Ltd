# Innovative Sankalp Design & Engineering — Website

Company website for **innovativesankalp.com.np**, built with [Astro](https://astro.build).
It's a fast static site now, and it can grow later (client login, dashboards, file sharing) without a rebuild.

## Where to edit things

| What you want to change | File |
| --- | --- |
| Email, phone, address, hours, LinkedIn, booking link, form key | `src/data/site.js` |
| The 8 services (titles and text) | `src/data/site.js` |
| Home page | `src/pages/index.astro` |
| About page (founder text, registration table) | `src/pages/about.astro` |
| Services page layout | `src/pages/services.astro` |
| Portfolio case studies and images | `src/pages/portfolio.astro` |
| How We Work page | `src/pages/process.astro` |
| Contact form and FAQ | `src/pages/contact.astro` |
| Colours and fonts | `src/styles/global.css` (top of file) |
| Header and footer | `src/layouts/Base.astro` |
| Images, logo, NDA PDF | `public/` folder |

## Run it on your computer

Open this folder in VS Code, then open the terminal (Terminal → New Terminal) and run:

```
npm install
npm run dev
```

Open http://localhost:4321 in your browser. Every time you save a file, the page updates.

## Put it live (Cloudflare Pages)

1. Push this folder to GitHub (GitHub Desktop → Commit → Push).
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → choose this repo.
3. Framework preset: **Astro**. Build command: `npm run build`. Output folder: `dist`.
4. Deploy. You get a free `*.pages.dev` address straight away.
5. Custom domains → add `innovativesankalp.com.np` and follow the DNS steps.

After that, every push to GitHub updates the live site automatically.

## Before launch: to-do

- [ ] Get a free Web3Forms key at https://web3forms.com and paste it into `web3formsKey` in `src/data/site.js` (until then, the contact form won't send)
- [ ] Confirm the email address `info@innovativesankalp.com.np` exists and receives mail
- [ ] Confirm working hours in `src/data/site.js`
- [ ] Add LinkedIn, Upwork and booking links (or leave them empty to hide them)
- [ ] Add your photo as `public/founder.jpg`, then set `hasFounderPhoto = true` in `src/pages/about.astro`
- [ ] Add NDA-safe project images to `public/portfolio/` and list them in `src/pages/portfolio.astro`
- [ ] Check the promises on the site match how you work: "reply within one working day", invoicing in USD/AUD by bank transfer, ASME Y14.5 for GD&T
