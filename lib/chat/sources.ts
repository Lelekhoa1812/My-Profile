import { projects, roles, visibleCases } from "../../content/site";
import { citedRefs, citedSegments, groundAnswer, stripCitations, type Segment } from "./citations";

export type { Segment };

export type Source = {
  sectionId: string;
  label: string;
  meta: string;
  href: string;
  terms: string[];
};

type ToolLikePart = { type: string; state?: string; output?: unknown };

const HREF: Record<string, string> = {
  "project-axion-workflows": "#case-axis",
  "project-medvietai": "#research",
  "project-sp500": "#projects",
  "project-estatefolio": "#projects",
  "project-adhd": "#projects",
  "project-medchat": "#projects",
  "project-public-code": "#archive",
  "project-hf-models": "#archive",
  skills: "#skills",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function monthLabel(value: string | null): string {
  if (!value) return "now";
  const [year, month] = value.split("-").map(Number);
  return `${MONTHS[month - 1]} ${year}`;
}

const GENERIC_TERMS = new Set(["public", "project", "projects", "engineer", "software", "senior", "github", "model", "models", "archive", "section", "record", "visitor", "page", "works"]);

function sourceTerms(label: string, heading: string, roleTitle?: string): string[] {
  const words = heading.split(/[\s,]+/).filter((word) => word.length > 4 && !GENERIC_TERMS.has(word.toLowerCase()));
  return [...new Set([label, heading, ...(roleTitle ? [roleTitle] : []), ...words])];
}
function describe(sectionId: string, heading: string, sourceType: string): Source {
  const role = roles.find((item) => item.sectionId === sectionId);
  const study = visibleCases.find((item) => item.sectionId === sectionId);
  const project = projects.find((item) => item.sectionId === sectionId);
  const label = role ? role.employer : project ? project.title : heading;
  const meta = role
    ? `${role.title} · ${monthLabel(role.start)} – ${monthLabel(role.end)}`
    : study
      ? `${study.role.split(",")[0]} · ${study.dates}`
      : project
        ? project.label
        : sourceType;
  const href = HREF[sectionId] ?? (study && !role ? `#case-${study.id}` : `#${sectionId}`);
  return { sectionId, label, meta, href, terms: sourceTerms(label, heading, role?.title) };
}

type Row = { ref: number; sectionId: string; heading: string; sourceType: string };

const FACTS_SOURCE: Source = { sectionId: "facts", label: "Profile", meta: "Contact and identity", href: "#contact", terms: [] };

function recordOutput(parts: readonly ToolLikePart[]): { rows: Row[]; numbers?: string[] } | undefined {
  for (const part of parts) {
    if (part.type !== "tool-search_record" || part.state !== "output-available") continue;
    const output = part.output as { sections?: Row[]; numbers?: string[] } | undefined;
    if (output && Array.isArray(output.sections)) return { rows: output.sections, numbers: output.numbers };
  }
  return undefined;
}

export type CitedAnswer = { answer: string; segments: Segment[]; sources: Source[] };

/** Ground the streamed text, then map its [n] markers to display sources (max `limit`). */
export function citedAnswer(parts: readonly ToolLikePart[], raw: string, limit = 4): CitedAnswer {
  const record = recordOutput(parts);
  const grounded = record?.numbers ? groundAnswer(raw, record.numbers.join(" ")) || raw : raw;
  const rows = record?.rows ?? [];
  const sources: Source[] = [];
  const order = new Map<number, number>();
  for (const ref of citedRefs(grounded)) {
    if (sources.length >= limit) break;
    const row = rows.find((item) => item.ref === ref);
    if (!row && ref !== 1) continue;
    const source = !row || row.sectionId === "facts" ? FACTS_SOURCE : describe(row.sectionId, row.heading, row.sourceType);
    const existing = sources.findIndex((item) => item.sectionId === source.sectionId);
    if (existing >= 0) {
      order.set(ref, existing);
      continue;
    }
    order.set(ref, sources.length);
    sources.push(source);
  }
  return { answer: stripCitations(grounded), segments: citedSegments(grounded, order), sources };
}

export function sourcesFromParts(parts: readonly ToolLikePart[], limit = 3): Source[] {
  const record = recordOutput(parts);
  if (record) return record.rows.filter((row) => row.sectionId !== "facts").slice(0, limit).map((row) => describe(row.sectionId, row.heading, row.sourceType));
  const read: Source[] = [];
  const searched: Source[] = [];
  for (const part of parts) {
    if (!part.type.startsWith("tool-") || part.state !== "output-available") continue;
    const output = part.output as Record<string, unknown> | undefined;
    if (!output || output.found !== true) continue;
    if (part.type === "tool-read_section" && typeof output.sectionId === "string") {
      read.push(describe(output.sectionId, String(output.heading ?? ""), String(output.sourceType ?? "")));
    }
    if (part.type === "tool-search_sections" && Array.isArray(output.sections)) {
      for (const hit of output.sections as Record<string, unknown>[]) {
        if (typeof hit.sectionId === "string") searched.push(describe(hit.sectionId, String(hit.heading ?? ""), String(hit.sourceType ?? "")));
      }
    }
  }
  const seen = new Set<string>();
  return [...read, ...searched].filter((source) => !seen.has(source.sectionId) && seen.add(source.sectionId)).slice(0, limit);
}
