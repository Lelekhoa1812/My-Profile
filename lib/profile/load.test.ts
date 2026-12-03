import { afterEach, describe, expect, it, vi } from "vitest";
import { loadProfile, resetProfileCache } from "./load";

describe("loadProfile", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    resetProfileCache();
  });

  it("serves the bundled record when no database is configured", async () => {
    vi.stubEnv("MONGODB_URI", "");
    const record = await loadProfile();
    expect(record.source).toBe("file");
    expect(record.facts.length).toBeGreaterThan(0);
    expect(record.sections.length).toBeGreaterThan(0);
  });
});
