// Website content comes from the editor in your ISDE admin (Website section).
//
// • While testing on your computer (npm run dev), every page load reads the
//   latest content live from your local server, so you see edits instantly.
// • When the live site is built, scripts/fetch-content.mjs saves the content
//   into src/data/content.json and downloads the images; pages read that file.
import { marked } from 'marked';
import saved from '../data/content.json';
import { site } from '../data/site.js';

export async function getContent() {
  if (import.meta.env.DEV) {
    try {
      const res = await fetch(`${site.apiUrl}/api/content`, { signal: AbortSignal.timeout(3000) });
      if (res.ok) {
        // Images live on the server while previewing
        const text = (await res.text()).replace(/(["(])\/media\//g, `$1${site.apiUrl}/media/`);
        return JSON.parse(text);
      }
    } catch {
      console.warn('[content] Server not reachable, showing saved content.');
    }
  }
  return saved;
}

// Markdown → HTML (blog articles)
export const md = (text = '') => marked.parse(text);

// Paragraphs separated by a blank line → array of HTML paragraphs (**bold** allowed)
export const paras = (text = '') =>
  text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => marked.parseInline(p.replace(/\n/g, ' ')));

export const pad2 = n => String(n).padStart(2, '0');
