// ─────────────────────────────────────────────────────────────
// TECHNICAL SETTINGS ONLY.
// Company details, page text, services, portfolio, FAQ and blog are
// edited in your admin: https://api.innovativesankalp.com.np/admin/website
// ─────────────────────────────────────────────────────────────

export const site = {
  url: 'https://innovativesankalp.com.np',

  // Your ISDE server. When testing on your computer (npm run dev),
  // .env.development points this to http://127.0.0.1:3000
  apiUrl: import.meta.env.PUBLIC_API_URL || 'https://api.innovativesankalp.com.np',

  // Client portal (runs on your server)
  get portalUrl() { return `${this.apiUrl}/portal`; },

  // Upload limits shown on the quote form (keep in sync with the server's .env)
  maxFiles: 5,
  maxFileMb: 20,
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'How We Work', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];
