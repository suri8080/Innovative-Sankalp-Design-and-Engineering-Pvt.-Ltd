// Runs before every build (npm run build, and on Cloudflare).
// 1. Downloads the latest website content from your ISDE server.
// 2. Downloads every image it uses into public/media, so the live
//    website never depends on the server laptop being online.
// If the server can't be reached, the last saved content is used and
// the build still succeeds.
import fs from 'node:fs';
import path from 'node:path';

const API = (process.env.CONTENT_API_URL || 'https://api.innovativesankalp.com.np').replace(/\/$/, '');
const OUT = path.resolve('src/data/content.json');
const MEDIA_DIR = path.resolve('public/media');

async function main() {
  console.log(`[content] Fetching ${API}/api/content`);
  let text;
  try {
    const res = await fetch(`${API}/api/content`, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    text = await res.text();
    JSON.parse(text);
  } catch (e) {
    console.warn(`[content] ⚠ Could not reach the server (${e.message}). Using the saved content in src/data/content.json.`);
    return;
  }

  const media = [...new Set([...text.matchAll(/\/media\/([\w-]+\.(?:jpg|jpeg|png|webp|gif))/gi)].map(m => m[1]))];
  fs.mkdirSync(MEDIA_DIR, { recursive: true });
  let downloaded = 0;
  for (const name of media) {
    const dest = path.join(MEDIA_DIR, name);
    if (fs.existsSync(dest)) continue;
    try {
      const r = await fetch(`${API}/media/${name}`, { signal: AbortSignal.timeout(60000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
      downloaded++;
    } catch (e) {
      console.warn(`[content] ⚠ Image ${name} could not be downloaded (${e.message}).`);
    }
  }

  const data = JSON.parse(text);
  delete data.generatedAt;
  fs.writeFileSync(OUT, JSON.stringify(data, null, 2));
  console.log(`[content] ✓ Content updated. ${media.length} images used, ${downloaded} downloaded.`);
}

main();
