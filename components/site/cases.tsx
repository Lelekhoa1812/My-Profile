import { ArrowDownRight, ArrowUpRight, CornerDownRight, UserCheck } from "lucide-react";
import Image from "next/image";
import type { Case, FlowStep } from "@/content/site";
import { STILLS } from "./stills";

function pad(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export function Cases({ items }: { items: Case[] }) {
  return (
    <div>
      <CaseIndex items={items} />
      <div className="mt-20 divide-y divide-white/12 border-y border-white/12 md:mt-28">
        {items.map((item, index) => (
          <CaseStudy key={item.id} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}

/** One line per case so a reader can scan every outcome in under a minute. */
function CaseIndex({ items }: { items: Case[] }) {
  return (
    <nav aria-label="Case studies at a glance">
      <p className="data text-[10px] text-white/50">At a glance</p>
      <ol className="mt-4 border-t border-white/20">
        {items.map((item, index) => {
          const lead = item.metrics[0];
          return (
            <li key={item.id} className="border-b border-white/12">
              <a
                href={`#case-${item.id}`}
                className="group grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline gap-x-4 gap-y-1 py-4 transition-colors hover:bg-white/[0.04] md:grid-cols-[2.5rem_minmax(0,1.3fr)_minmax(0,1fr)_11.5rem_1.25rem] md:gap-x-6 md:py-5"
              >
                <span className="font-mono text-[11px] text-white/50">{pad(index)}</span>
                <span className="min-w-0">
                  <span className="block text-[1.0625rem] leading-snug text-ink">{item.short}</span>
                  <span className="data mt-1 block text-[10px] text-white/50">
                    {item.org} · {item.dates}
                  </span>
                </span>
                <span className="col-start-2 min-w-0 md:col-start-3 md:row-start-1">
                  {lead ? (
                    <>
                      <span className="font-light tabular-nums text-ink">{lead.value}</span>{" "}
                      <span className="text-white/72">{lead.label}</span>
                    </>
                  ) : null}
                </span>
                <span className="data col-start-2 text-[10px] text-white/55 md:col-start-4 md:row-start-1">{item.stage}</span>
                <ArrowDownRight aria-hidden className="hidden h-4 w-4 text-white/40 transition-colors group-hover:text-white md:block" strokeWidth={1.5} />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function CaseStudy({ item, index }: { item: Case; index: number }) {
  const still = item.image ? STILLS[item.image.src] : undefined;
  return (
    <article id={`case-${item.id}`} aria-labelledby={`case-${item.id}-title`} className="scroll-mt-24 py-16 md:py-24">
      <header className="max-w-[60rem]">
        <p className="data flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-white/55">
          <span className="font-mono text-white/72">{pad(index)}</span>
          <span className="border border-white/30 px-2 py-1 text-white/72">{item.stage}</span>
          <span>
            {item.role} · {item.org} · {item.dates}
            {item.place ? ` · ${item.place}` : ""}
          </span>
        </p>
        <h3 id={`case-${item.id}-title`} className="balance mt-6 text-[clamp(1.75rem,3.2vw,2.75rem)] font-light leading-[1.08] tracking-[-0.02em] text-ink">
          {item.headline}
        </h3>
        <p className="pretty mt-6 max-w-[44rem] text-[clamp(1.0625rem,1.4vw,1.1875rem)] font-light leading-relaxed text-white/72">{item.problem}</p>
      </header>

      <dl className={`mt-10 grid gap-x-8 gap-y-8 ${item.metrics.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:max-w-[42rem]"}`}>
        {item.metrics.map((metric) => (
          <div key={metric.label} className="border-t border-white/25 pt-4">
            <dt className="sr-only">{metric.label}</dt>
            <dd>
              <span className="block text-[clamp(1.875rem,3vw,2.5rem)] font-light leading-none tracking-[-0.02em] tabular-nums text-ink">{metric.value}</span>
              <span className="mt-2.5 block leading-snug text-white/88">{metric.label}</span>
              <span className="mt-1.5 block font-mono text-[11px] leading-snug text-white/50">{metric.scope}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-12 lg:col-span-7">
          <Block title="What I owned">
            <ul className="space-y-3">
              {item.owned.map((line) => (
                <li key={line} className="pretty border-t border-white/10 pt-3 leading-relaxed text-white/88">
                  {line}
                </li>
              ))}
            </ul>
          </Block>

          {item.decisions.length > 0 ? (
            <Block title="Decisions and trade-offs">
              <ol className="space-y-0">
                {item.decisions.map((decision) => (
                  <li key={decision.chose} className="grid gap-x-6 gap-y-1.5 border-t border-white/10 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                    <p className="leading-snug text-ink">
                      {decision.chose}
                      <span className="mt-1 block text-[0.9375rem] text-white/55">over {decision.over}</span>
                    </p>
                    <p className="pretty text-[0.9375rem] leading-relaxed text-white/72">{decision.because}</p>
                  </li>
                ))}
              </ol>
            </Block>
          ) : null}

          <div className="grid gap-12 md:grid-cols-2 md:gap-8">
            <Block title="How it was measured">
              <ul className="space-y-3">
                {item.evaluation.map((line) => (
                  <li key={line} className="pretty text-[0.9375rem] leading-relaxed text-white/72">
                    {line}
                  </li>
                ))}
              </ul>
            </Block>
            <Block title="What the numbers do not show">
              <p className="pretty border-l border-white/25 pl-4 text-[0.9375rem] leading-relaxed text-white/72">{item.limits}</p>
            </Block>
          </div>

          {item.also ? <p className="pretty border-t border-white/10 pt-5 text-[0.9375rem] leading-relaxed text-white/72">{item.also}</p> : null}

          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <ul className="flex flex-wrap gap-2" aria-label="Stack">
              {item.stack.map((tool) => (
                <li key={tool} className="data border border-white/20 px-2.5 py-1.5 text-[10px] tracking-[0.14em] text-white/72">
                  {tool}
                </li>
              ))}
            </ul>
            {item.links.length > 0 ? (
              <p className="flex shrink-0 flex-wrap gap-6">
                {item.links.map((link) => {
                  const external = link.href.startsWith("http");
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      className="data flex min-h-6 items-center gap-1.5 border-b border-white/40 pb-1 text-[11px] text-ink hover:border-white"
                    >
                      {link.label}
                      {external ? <ArrowUpRight aria-hidden className="h-3.5 w-3.5" strokeWidth={1.5} /> : <ArrowDownRight aria-hidden className="h-3.5 w-3.5" strokeWidth={1.5} />}
                    </a>
                  );
                })}
              </p>
            ) : null}
          </div>
        </div>

        <aside className="flex flex-col gap-8 self-start lg:sticky lg:top-28 lg:col-span-5" aria-label={`${item.short}: architecture`}>
          <div className="flex items-baseline justify-between gap-4">
            <p className="data text-[10px] text-white/50">Architecture</p>
            <p className="data flex items-center gap-4 text-[9px] text-white/50">
              <span className="flex items-center gap-1.5"><span aria-hidden className="h-2 w-2 rounded-full bg-white" />Person</span>
              <span className="flex items-center gap-1.5"><span aria-hidden className="h-2 w-2 rotate-45 border border-white" />Check</span>
            </p>
          </div>
          <Flow steps={item.flow} title={item.headline} />
          {still ? (
            <figure className="border border-white/15 p-2">
              <Image src={still} alt={item.image?.alt ?? ""} sizes="(min-width: 1024px) 34vw, 100vw" className="h-auto w-full opacity-90 grayscale transition duration-700 hover:opacity-100 hover:grayscale-0" />
            </figure>
          ) : null}
        </aside>
      </div>
    </article>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h4 className="data mb-4 text-[10px] text-white/50">{title}</h4>
      {children}
    </section>
  );
}

function Flow({ steps, title }: { steps: FlowStep[]; title: string }) {
  return (
    <figure className="columns-hair relative border border-white/15 px-6 py-7 md:px-8">
      <figcaption className="sr-only">{title}</figcaption>
      <ol className="relative">
        {steps.map((step, index) => (
          <li key={step.label} className="relative flex items-stretch gap-4">
            <div className="flex w-3 flex-col items-center">
              <span className={`mt-[0.7rem] block h-2.5 w-2.5 shrink-0 border ${step.gate ? "rounded-full border-white bg-white" : step.check ? "rotate-45 border-white bg-black" : "rounded-full border-white/70 bg-black"}`} />
              {index < steps.length - 1 ? <span className="w-px flex-1 bg-white/35" /> : null}
            </div>
            <div className="min-w-0 flex-1">
            <div className={`mb-3 flex items-center justify-between gap-3 px-3.5 py-2.5 ${step.gate ? "border border-white/80 bg-white/[0.06] outline outline-1 outline-offset-[3px] outline-white/25" : step.check ? "border border-dashed border-white/60" : "border border-white/18"}`}>
              <span className="leading-snug text-ink">{step.label}</span>
              {step.gate ? (
                <span className="flex items-center gap-2">
                  <span className="data text-[9px] text-white/60">Human gate</span>
                  <UserCheck aria-hidden className="h-4 w-4 shrink-0 text-ink" strokeWidth={1.5} />
                </span>
              ) : step.note ? (
                <span className="data text-right text-[10px] normal-case tracking-[0.04em] text-white/50">{step.note}</span>
              ) : null}
            </div>
              {step.branch ? (
                <p className="mb-3 ml-3.5 flex items-start gap-2 border-l border-dashed border-white/40 pl-3 text-[12px] leading-snug text-white/65">
                  <CornerDownRight aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/55" strokeWidth={1.5} />
                  <span>
                    <span className="sr-only">Off the main path: </span>
                    {step.branch}
                  </span>
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
