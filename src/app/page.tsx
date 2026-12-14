import { CurlHint } from "@/components/curl-hint";
import { Explorer, type Item } from "@/components/explorer";
import { DatasetCard } from "@/components/dataset-card";
import { datasets, getCode, groups, practicals } from "@/data/practicals";

const notes = { list: null, pdf: "From PDF write-up", syllabus: "Syllabus extra" } as const;

export default function Home() {
  const items: Item[] = practicals.map((p) => ({
    n: p.n,
    slug: p.slug,
    group: p.group,
    groupName: groups[p.group].full,
    lang: p.lang,
    ps: p.ps,
    note: notes[p.source],
    code: getCode(p),
    copyLabel: p.kind === "code" ? `Copy code for ${p.slug}` : `Copy ${p.kind} for ${p.slug}`,
  }));

  return (
    <main className="mx-auto w-full max-w-5xl px-5 pt-16 pb-24 sm:px-8 sm:pt-24">
      <header className="max-w-2xl">
        <p className="enter font-mono text-[13px] text-muted" style={{ "--i": 0 } as React.CSSProperties}>
          SPPU · BE Computer · 2019 pattern
        </p>
        <h1
          className="enter mt-3 text-[34px] leading-[1.1] font-semibold tracking-[-0.02em] text-balance sm:text-[44px]"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          LP-III practicals
        </h1>
        <p
          className="enter mt-4 text-[16px] leading-7 text-pretty text-muted"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          {practicals.length} practicals with code, steps to run and viva answers. Find yours by a word from the slip,
          or pull it straight into a terminal.
        </p>
      </header>

      <div className="enter surface mt-8 max-w-2xl overflow-hidden rounded-2xl py-1" style={{ "--i": 3 } as React.CSSProperties}>
        <CurlHint
          rows={[
            ["", "numbered list"],
            ["/ps", "full problem statements"],
            ["/1", "code, copied to clipboard"],
            ["/1/viva", "steps, output and viva"],
            ["/data", "datasets"],
          ]}
        />
      </div>

      <div className="mt-12">
        <Explorer items={items} />
      </div>

      <section id="datasets" aria-labelledby="h-datasets" className="mt-16 scroll-mt-8">
        <h2 id="h-datasets" className="mb-3 flex items-center gap-2 text-[13px] font-medium text-muted">
          Datasets
          <span className="tabular-nums text-faint">{datasets.length}</span>
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {datasets.map((d) => (
            <DatasetCard
              key={d.file}
              d={d}
              usedBy={practicals
                .filter((p) => p.dataset?.file === d.file)
                .map((p) => `${p.n} ${p.slug}`)
                .join(", ")}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
