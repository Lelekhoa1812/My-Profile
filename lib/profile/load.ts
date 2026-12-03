import profile from "../../content/profile.json";
import { getDb, markMongoDown, mongoIsQuiet } from "../db/client";
import { withArchive } from "./archive";
import { needsRefresh, profileHash, seedProfile } from "./seed";
import type { ProfileFact, ProfileSection } from "./store";

export type ProfileRecord = {
  facts: ProfileFact[];
  sections: ProfileSection[];
  source: "database" | "file";
};

// The stored record is seeded from content/profile.json at deploy time, so one instance can
// keep what it read for a while: warm requests then skip the database entirely.
const CACHE_MS = 10 * 60 * 1000;
const cache = globalThis as unknown as { profileRecord?: { at: number; record: ProfileRecord }; profilePending?: Promise<ProfileRecord> };

export function resetProfileCache(): void {
  cache.profileRecord = undefined;
  cache.profilePending = undefined;
}

/** One read at a time: a warm-up from the page load and the first question share it. */
export function loadProfile(): Promise<ProfileRecord> {
  if (!process.env.MONGODB_URI || mongoIsQuiet()) return Promise.resolve(fileRecord());
  const held = cache.profileRecord;
  if (held && Date.now() - held.at < CACHE_MS) return Promise.resolve(held.record);
  cache.profilePending ??= readRecord().finally(() => {
    cache.profilePending = undefined;
  });
  return cache.profilePending;
}

async function readRecord(): Promise<ProfileRecord> {
  try {
    const db = getDb();
    const readAll = () => Promise.all([
      db.collection<ProfileFact>("profile_facts").find({ visibility: "public" }).toArray(),
      db.collection<ProfileSection>("chunks").find({ visibility: "public" }).toArray(),
      db.collection<{ hash?: string }>("profile_meta").findOne({ key: "content" }),
    ] as const);
    let [facts, sections, stored] = await readAll();
    if (needsRefresh(facts.length, sections.length, stored?.hash ?? null, profileHash())) {
      await seedProfile(db);
      [facts, sections, stored] = await readAll();
    }
    if (facts.length > 0 && sections.length > 0) {
      const record: ProfileRecord = { facts, sections: withArchive(sections), source: "database" };
      cache.profileRecord = { at: Date.now(), record };
      return record;
    }
  } catch (error) {
    const name = error instanceof Error ? error.name : "Error";
    console.error(`Profile database unavailable: ${name}`);
    markMongoDown();
  }
  return fileRecord();
}

function fileRecord(): ProfileRecord {
  return { facts: profile.facts, sections: withArchive(profile.sections), source: "file" };
}
