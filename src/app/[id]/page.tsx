import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/copy-button";
import { CurlHint } from "@/components/curl-hint";
import { DatasetCard } from "@/components/dataset-card";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { fileName, findPractical, getCode, getCodeHtml, groups, practicals } from "@/data/practicals";

const dot = { daa: "bg-daa", ml: "bg-ml", bt: "bg-bt" };
const notes = {
  list: null,
  pdf: "Not in the assignment list, but its write-up is in the PDF.",
  syllabus: "Not in your college list. It is in the SPPU syllabus, so it can still come.",
} as const;

export function generateStaticParams() {
  return practicals.map((p) => ({ id: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[id]">): Promise<Metadata> {
  const { id } = await params;
  const p = findPractical(id);
  return p ? { title: `${p.n} ${p.slug}`, description: p.ps } : {};
}

export default async function PracticalPage({ params }: PageProps<"/[id]">) {
  const { id } = await params;
  const p = findPractical(id);
  if (!p) notFound();

  const code = getCode(p);
  const prev = practicals.find((x) => x.n === p.n - 1);
  const next = practicals.find((x) => x.n === p.n + 1);
  const contentTitle = p.kind === "code" ? fileName(p) : p.kind === "steps" ? "Steps" : "Report notes";

  return (
    <main className="mx-auto w-full max-w-3xl px-5 pt-10 pb-24 sm:px-8 sm:pt-14">
      <Link
        href="/"
        className="press -ml-2.5 inline-flex h-8 items-center gap-1.5 rounded-lg pr-3 pl-2 text-[13px] font-medium text-muted hover:bg-hover hover:text-fg focus-visible:outline-2 focus-visible:outline-daa"
      >
        <ArrowLeftIcon />
        All practicals
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[13px] text-muted">
          <span className="tabular-nums font-medium text-fg">{String(p.n).padStart(2, "0")}</span>
          <span>{p.slug}</span>
          <span className="text-faint" aria-hidden>
            ·
          </span>
          <span>{p.lang}</span>
          <span className="text-faint" aria-hidden>
            ·
          </span>
          <span className="inline-flex items-center gap-1.5 font-sans">
            <span className={`size-1.5 rounded-full ${dot[p.group]}`} aria-hidden />
            {groups[p.group].full}
          </span>
        </div>
        <h1 className="mt-4 text-[22px] leading-[1.4] font-semibold tracking-[-0.01em] text-pretty sm:text-[26px]">
          {p.ps}
        </h1>
        {notes[p.source] && <p className="mt-3 text-[14px] text-muted">{notes[p.source]}</p>}
      </header>

      <section aria-labelledby="code" className="surface mt-8 overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between py-1.5 pr-1.5 pl-5 shadow-[0_1px_0_var(--ring)]">
          <h2 id="code" className="font-mono text-[13px] text-muted">
            {contentTitle}
          </h2>
          <CopyButton text={code} label={`Copy ${contentTitle}`} showText />
        </div>
        <div className="bg-sunken" dangerouslySetInnerHTML={{ __html: getCodeHtml(p) }} />
      </section>

      <div className="surface mt-4 overflow-hidden rounded-2xl py-1">
        <CurlHint
          rows={[
            [`/${p.n}`, "code in terminal"],
            [`/${p.n}/viva`, "steps and viva"],
          ]}
        />
      </div>

      {p.dataset && (
        <section aria-labelledby="dataset" className="mt-14">
          <h2 id="dataset" className="text-[18px] font-semibold tracking-[-0.01em]">
            Dataset
          </h2>
          <div className="mt-4">
            <DatasetCard d={p.dataset} />
          </div>
        </section>
      )}

      <section aria-labelledby="steps" className="mt-14">
        <h2 id="steps" className="text-[18px] font-semibold tracking-[-0.01em]">
          Steps to run
        </h2>
        <ol className="mt-4 space-y-2.5">
          {p.steps.map((s, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-6">
              <span className="w-5 shrink-0 text-right font-mono text-[13px] leading-6 tabular-nums text-faint">{i + 1}</span>
              <span className="text-pretty">{s}</span>
            </li>
          ))}
        </ol>
      </section>

      {p.output.length > 0 && (
        <section aria-labelledby="output" className="mt-14">
          <h2 id="output" className="text-[18px] font-semibold tracking-[-0.01em]">
            Expected output
          </h2>
          <ul className="mt-4 space-y-2.5">
            {p.output.map((s, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-6">
                <span className="w-5 shrink-0 text-right text-faint" aria-hidden>
                  –
                </span>
                <span className="text-pretty">{s}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="viva" className="mt-14 scroll-mt-8">
        <h2 id="viva" className="text-[18px] font-semibold tracking-[-0.01em]">
          Viva <span className="tabular-nums font-normal text-faint">{p.viva.length}</span>
        </h2>
        <ol className="mt-2 divide-y divide-[var(--ring)]">
          {p.viva.map(([q, a], i) => (
            <li key={i} className="flex gap-3 py-4">
              <span className="w-5 shrink-0 text-right font-mono text-[13px] leading-6 tabular-nums text-faint">{i + 1}</span>
              <div className="min-w-0">
                <p className="text-[15px] leading-6 font-medium text-pretty">{q}</p>
                <p className="mt-1 text-[15px] leading-6 text-pretty text-muted">{a}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <nav aria-label="More practicals" className="mt-14 grid grid-cols-2 gap-3">
        {prev ? (
          <Link
            href={`/${prev.slug}`}
            className="card surface flex flex-col gap-1 rounded-2xl px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-daa"
          >
            <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
              <ArrowLeftIcon /> Previous
            </span>
            <span className="font-mono text-[14px]">
              {prev.n} {prev.slug}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/${next.slug}`}
            className="card surface flex flex-col items-end gap-1 rounded-2xl px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-daa"
          >
            <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
              Next <ArrowRightIcon />
            </span>
            <span className="font-mono text-[14px]">
              {next.n} {next.slug}
            </span>
          </Link>
        )}
      </nav>
    </main>
  );
}
