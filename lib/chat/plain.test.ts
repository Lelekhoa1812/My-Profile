import { describe, expect, it } from "vitest";
import { createPlainWriter, plainWording } from "./plain";

describe("plainWording", () => {
  it("rewrites a denial that names the sources", () => {
    expect(plainWording("No, the sources do not show Liam working at Google.")).toBe("No, nothing public shows Liam working at Google.");
    expect(plainWording("The sources do not state how many customers use it [2].")).toBe("Nothing public states how many customers use it [2].");
    expect(plainWording("The record does not have a user count.")).toBe("Nothing public has a user count.");
  });

  it("rewrites a positive claim that names the sources", () => {
    expect(plainWording("The sources list his roles as Senior AI Engineer.")).toBe("His public profile lists his roles as Senior AI Engineer.");
    expect(plainWording("The sources record a reduction of 40 percent.")).toBe("His public profile records a reduction of 40 percent.");
  });

  it("leaves the resume and ordinary words alone", () => {
    const text = "His resume records about 35 percent less admin effort, and the record number is not a claim.";
    expect(plainWording(text)).toBe(text);
  });
});

describe("createPlainWriter", () => {
  function run(chunks: string[]): string {
    let out = "";
    const writer = createPlainWriter((text) => {
      out += text;
    });
    for (const chunk of chunks) writer.push(chunk);
    writer.flush();
    return out;
  }

  it("rewrites a phrase split across chunks", () => {
    const text = "Liam led a four-person team at PopTech and shipped a forecasting platform. No, the sources do not show any work at Google. He is in Melbourne.";
    const chunks = text.match(/.{1,7}/g) ?? [];
    expect(run(chunks)).toBe("Liam led a four-person team at PopTech and shipped a forecasting platform. No, nothing public shows any work at Google. He is in Melbourne.");
  });

  it("passes short text through on flush", () => {
    expect(run(["Yes.", " Ok."])).toBe("Yes. Ok.");
  });

  it("keeps text without a match byte for byte", () => {
    const text = "CVA is a career agent that scores role fit and drafts a CV with a reviewer agent and human approval [2].";
    expect(run(text.match(/.{1,5}/g) ?? [])).toBe(text);
  });
});
