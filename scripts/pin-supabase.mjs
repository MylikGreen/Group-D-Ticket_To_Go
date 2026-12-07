// Adds an integrity (SRI) hash to every supabase-js <script> tag.
// Usage:  node scripts/pin-supabase.mjs          (uses the version already in the HTML)
// Run it again whenever you change the pinned version.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const FILES = ["index.html", "pages/login.html", "pages/assistant.html"];
const TAG = /<script src="(https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@(\d+\.\d+\.\d+)\/dist\/umd\/supabase\.js)"[^>]*><\/script>/g;

const hashes = new Map();
async function sri(url) {
  if (!hashes.has(url)) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Could not download ${url} (${res.status})`);
    const bytes = Buffer.from(await res.arrayBuffer());
    hashes.set(url, "sha384-" + createHash("sha384").update(bytes).digest("base64"));
  }
  return hashes.get(url);
}

for (const file of FILES) {
  let html = readFileSync(file, "utf8");
  const matches = [...html.matchAll(TAG)];
  for (const m of matches) {
    const integrity = await sri(m[1]);
    html = html.replace(
      m[0],
      `<script src="${m[1]}" integrity="${integrity}" crossorigin="anonymous"></script>`,
    );
    console.log(`${file}: supabase-js@${m[2]} -> ${integrity}`);
  }
  writeFileSync(file, html);
}
