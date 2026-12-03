// Embed every public profile section and archive item into content/embeddings.json.
// Unchanged passages keep their stored vectors; only new or edited text is re-embedded.
//
//   npm run embed

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "vitest";
import profile from "../content/profile.json";
import { withArchive } from "../lib/profile/archive";
import { passageText } from "../lib/retrieval/hybrid";
import { contentHash, EMBED_DIMS, EMBED_MODEL, embedTexts, quantise, type VectorFile } from "../lib/retrieval/vectors";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = resolve(ROOT, "content/embeddings.json");

function keys(): string[] {
  const text = readFileSync(resolve(ROOT, ".env"), "utf8");
  return [...text.matchAll(/^NVIDIA_NIM_API_KEY_\d+=(.+)$/gm)].map((match) => match[1]!.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
}

test("embed the record", { timeout: 600_000 }, async () => {
  const secrets = keys();
  if (secrets.length === 0) throw new Error("No NVIDIA_NIM_API_KEY_n in .env");
  const previous = JSON.parse(readFileSync(OUT, "utf8")) as VectorFile;
  const reuse = previous.model === EMBED_MODEL && previous.dims === EMBED_DIMS ? previous.items : {};
  const sections = withArchive(profile.sections).filter((section) => (section.visibility ?? "public") === "public");
  const items: VectorFile["items"] = {};
  const todo: { id: string; text: string; hash: string }[] = [];
  for (const section of sections) {
    const text = passageText(section);
    const hash = contentHash(text);
    const stored = reuse[section.sectionId];
    if (stored?.hash === hash) items[section.sectionId] = stored;
    else todo.push({ id: section.sectionId, text, hash });
  }
  console.log(`${sections.length} passages, ${todo.length} to embed`);
  for (let start = 0; start < todo.length; start += 32) {
    const batch = todo.slice(start, start + 32);
    let vectors: Float32Array[] | null = null;
    for (let attempt = 0; attempt < secrets.length && !vectors; attempt += 1) {
      vectors = await embedTexts(batch.map((item) => item.text), "passage", secrets[(start / 32 + attempt) % secrets.length]!, { timeoutMs: 60_000 });
    }
    if (!vectors) throw new Error(`Embedding failed for batch at ${start}`);
    batch.forEach((item, index) => {
      items[item.id] = { hash: item.hash, ...quantise(vectors![index]!) };
    });
    console.log(`embedded ${Math.min(start + 32, todo.length)}/${todo.length}`);
  }
  const ordered = Object.fromEntries(Object.entries(items).sort(([left], [right]) => left.localeCompare(right)));
  writeFileSync(OUT, `${JSON.stringify({ model: EMBED_MODEL, dims: EMBED_DIMS, items: ordered })}\n`);
  console.log(`wrote ${Object.keys(ordered).length} vectors`);
});
