import { describe, expect, it } from "vitest";
import { citedAnswer, monthLabel, sourcesFromParts } from "./sources";

const record = {
  type: "tool-search_record",
  state: "output-available",
  output: {
    found: true,
    numbers: ["40", "2025", "2026"],
    sections: [
      { ref: 1, sectionId: "facts", heading: "Profile facts", sourceType: "facts" },
      { ref: 2, sectionId: "role-harry-senior", heading: "Harry the Hirer, Senior AI Engineer", sourceType: "role" },
      { ref: 3, sectionId: "role-axion", heading: "Axion Solutions", sourceType: "role" },
      { ref: 4, sectionId: "project-public-code", heading: "Public repositories", sourceType: "project" },
    ],
  },
};

describe("citedAnswer", () => {
  it("orders sources by first citation and strips the markers", () => {
    const cited = citedAnswer([record], "Liam built hybrid retrieval at Harry the Hirer [2]. It cut lookup about 40% [2][3]. Reach him by email [1].");
    expect(cited.answer).toBe("Liam built hybrid retrieval at Harry the Hirer. It cut lookup about 40%. Reach him by email.");
    expect(cited.sources.map((source) => source.sectionId)).toEqual(["role-harry-senior", "role-axion", "facts"]);
    expect(cited.segments.filter((segment) => segment.ref !== undefined).map((segment) => segment.ref)).toEqual([0, 0, 2]);
  });

  it("drops a sentence with a number the evidence does not hold", () => {
    const cited = citedAnswer([record], "Lookup fell about 40% [2]. Revenue rose 300% [3].");
    expect(cited.answer).toBe("Lookup fell about 40%.");
  });

  it("labels the Axion role with its recorded title", () => {
    const cited = citedAnswer([record], "He works at Axion Solutions [3].");
    expect(cited.sources[0]).toMatchObject({ label: "Axion Solutions", href: "#role-axion" });
    expect(cited.sources[0]?.meta).toBe("Senior AI Software Engineer · Jul 2026 – now");
  });

  it("ignores a citation number that no source carries", () => {
    expect(citedAnswer([record], "Something [9].").sources).toEqual([]);
  });
});

describe("sourcesFromParts", () => {
  it("lists retrieved sections without the facts block", () => {
    expect(sourcesFromParts([record]).map((source) => source.sectionId)).toEqual(["role-harry-senior", "role-axion", "project-public-code"]);
  });

  it("points a public repository chip at the archive", () => {
    expect(sourcesFromParts([record])[2]?.href).toBe("#archive");
  });
});

describe("monthLabel", () => {
  it("formats a month and an open end", () => {
    expect(monthLabel("2025-12")).toBe("Dec 2025");
    expect(monthLabel(null)).toBe("now");
  });
});
