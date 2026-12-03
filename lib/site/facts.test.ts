import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("public facts", () => {
  it("uses the public title and does not lead with product names", () => {
    const site = readFileSync("content/site.ts", "utf8");
    const layout = readFileSync("app/layout.tsx", "utf8");
    expect(site).toContain('title: "AI Software Engineer"');
    expect(layout).toContain("Liam Le · AI Software Engineer");
    // FoodFlow may appear in the Axion Timeline entry only (decided 2026-12-03); nowhere else leads the page.
    const page = site.replace(/export const starterQuestions = \[[\s\S]*?\];/, "").replace(/export const roles: Role\[\] = \[[\s\S]*?\n\];\n/, "");
    expect(page).not.toContain("FoodFlow");
    expect(page).not.toContain("Copilot");
    const roleList = site.match(/export const roles: Role\[\] = \[[\s\S]*?\n\];\n/)?.[0] ?? "";
    const axion = roleList.match(/id: "axion"[\s\S]*?\n  \},/)?.[0] ?? "";
    expect(axion).toContain("FoodFlow");
    expect(site).toContain('title: "AI Software Engineer"');
    expect(site).toContain("startup scouting");
    expect(site).not.toContain("workflows for outreach");
  });

  it("uses the illustration stills", () => {
    const stills = readFileSync("components/site/stills.ts", "utf8");
    expect(stills).toContain("illustrations/clara.jpg");
    expect(stills).not.toContain('from "@/img/clara.jpeg"');
  });
});
