import { describe, expect, it } from "vitest";
import { fallbackPlan, parsePlan } from "./plan";

describe("parsePlan", () => {
  it("reads the planner JSON, even after a think block", () => {
    const plan = parsePlan('<think>hm</think>{"standalone":"What did Liam build at Mizco?","queries":["Mizco RFQ vLLM","constrained JSON review"],"intent":"profile"}', "what did he build there?");
    expect(plan).toEqual({ standalone: "What did Liam build at Mizco?", queries: ["Mizco RFQ vLLM", "constrained JSON review"], intent: "profile", planned: true });
  });

  it("falls back to the raw question on bad output", () => {
    expect(parsePlan("no json here", "Who is Liam?")).toEqual(fallbackPlan("Who is Liam?"));
  });

  it("caps queries at three and keeps a known intent", () => {
    const plan = parsePlan('{"standalone":"x x x x","queries":["a1","b1","c1","d1"],"intent":"weird"}', "q");
    expect(plan.queries).toHaveLength(3);
    expect(plan.intent).toBe("profile");
  });

  it("routes a pay question without the model", () => {
    expect(fallbackPlan("What salary does he expect?").intent).toBe("pay");
  });
});
