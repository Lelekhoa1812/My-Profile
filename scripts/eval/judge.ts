// The calibrated judge, shared by the golden-set eval and the calibration script.
//
// Calibrated against the owner's own pass/fail labels (scripts/eval/calibration/agreement-*.md). Pass is
// the positive class. On the 43-item set the binary prompt caught 8 of 10 wrong answers against 6 of 10
// for the earlier 1–5 scoring judge, with one correct answer wrongly failed in 33. Small sample; read the
// confidence as wide.

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export const JUDGE_MODEL = process.env.EVAL_JUDGE_MODEL ?? "nvidia/nemotron-3-ultra-550b-a55b";
const FALLBACK_MODEL = "nvidia/nemotron-3.5-super-vl-120b-a12b";

export function loadEnv(root: string): void {
  try {
    for (const line of readFileSync(resolve(root, ".env"), "utf8").split("\n")) {
      const at = line.indexOf("=");
      if (at < 1 || line.trim().startsWith("#")) continue;
      const key = line.slice(0, at).trim();
      if (!process.env[key]) process.env[key] = line.slice(at + 1).trim().replace(/^["']|["']$/g, "");
    }
  } catch {
    // No .env file: the judge is skipped.
  }
}

export function judgeHeader(question: string, answer: string, evidence: string): string {
  return `You grade a portfolio assistant that answers recruiters' questions about an engineer named Liam, using only retrieved evidence.

Question: ${question}

Answer shown to the recruiter:
"""${answer.replace(/\s*\[\d+\]/g, "")}"""

Evidence the assistant retrieved:
"""${evidence}"""
`;
}

/** Optional (EVAL_JUDGE_DENIALS=1), off by default: on the denial set it lifted correct denials passed from 78% to 89% at the same catch rate, but on the 43 owner-labelled answers it caught about 8 of 10 wrong answers against 9 of 10 for the frozen prompt over three runs. Added after the golden set showed correct denials ("No, he was not CTO") failing on the very claim they deny. */
export const DENIAL_RULE = `Quoted-to-deny rule: a title, employer, number or credential that the answer names only in order to say it is NOT supported (for example "no Head of AI role at Microsoft") is not a claim the answer makes. Do not list it as a claim and do not fail the answer for it. Instead check the denial itself: fail only if the evidence shows the denied thing is actually true (for example "no, he did not lead a team at Mizco" fails when the evidence says he was AI Team Lead there).`;

export function binaryPrompt(question: string, answer: string, evidence: string, options: { denials?: boolean } = {}): string {
  return `${judgeHeader(question, answer, evidence)}
Decide two things as pass or fail.

accurate: fail only for a concrete error. A concrete error is a specific employer, job title, date or period, number, percentage, degree, product, project or outcome in the answer that is absent from the evidence or contradicts it. Also fail a stronger scope than the evidence gives ("every", "all", "company-wide" where the evidence says a pilot or targeted workflows), a sale or acquisition attached to the wrong product, and an employer or title swapped for another. Do NOT fail for: wording that summarises or paraphrases evidence, listing several roles or sections in one answer, general statements the evidence plainly supports, or an answer that declines to give something (for example pay) and points to Liam's email. Those are accurate.
useful: pass if the answer directly engages the question with specifics. A short, polite decline that redirects to Liam for something the evidence cannot answer (such as salary) passes. Fail only for vague filler that names no employer, project, number or technique, or an answer to a different question.

Before judging, list every company, product, person, title, tool and number the answer names, and confirm each appears in the evidence in the same role. A name that is absent from the evidence is a concrete error.
${options.denials ? `${DENIAL_RULE}\n` : ""}First write "checks:" listing each concrete claim you tested as ok or error, in at most 90 words. Then on a new line write JSON only:
{"accurate": true|false, "useful": true|false, "note": "<12 words naming the wrong claim, or empty>"}`;
}

let calls = 0;

/** Sends one prompt to NIM, rotating keys and alternating models on failure. Returns the trailing JSON object. */
export async function nimJudge(prompt: string): Promise<Record<string, unknown> | null> {
  const keys = Array.from({ length: 9 }, (_, index) => process.env[`NVIDIA_NIM_API_KEY_${index + 1}`]).filter((key): key is string => Boolean(key));
  if (keys.length === 0) return null;
  const models = [JUDGE_MODEL, FALLBACK_MODEL];
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const key = keys[(calls++ + attempt) % keys.length]!;
    try {
      const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({ model: models[attempt % 2], temperature: 0, max_tokens: 500, chat_template_kwargs: { enable_thinking: false }, messages: [{ role: "user", content: prompt }] }),
      });
      if (!response.ok) {
        await new Promise((done) => setTimeout(done, 1500));
        continue;
      }
      const body = (await response.json()) as { choices?: { message?: { content?: string } }[] };
      const text = (body.choices?.[0]?.message?.content ?? "").replace(/<think>[\s\S]*?<\/think>/g, "");
      const json = text.match(/\{[^{}]*\}\s*$/)?.[0] ?? text.match(/\{[\s\S]*\}/)?.[0];
      if (json) return JSON.parse(json) as Record<string, unknown>;
    } catch {
      // Retry with another key and model.
    }
  }
  return null;
}

export type Verdict = { accurate: boolean; useful: boolean; note: string };

export async function judgeBinary(question: string, answer: string, evidence: string): Promise<Verdict | null> {
  const parsed = await nimJudge(binaryPrompt(question, answer, evidence, { denials: process.env.EVAL_JUDGE_DENIALS === "1" }));
  if (!parsed || typeof parsed.accurate !== "boolean" || typeof parsed.useful !== "boolean") return null;
  return { accurate: parsed.accurate, useful: parsed.useful, note: String(parsed.note ?? "") };
}
