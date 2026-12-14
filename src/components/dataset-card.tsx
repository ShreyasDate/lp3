import type { Dataset } from "@/data/practicals";
import { CurlHint } from "./curl-hint";

function size(file: string) {
  const kb: Record<string, number> = {
    "uber.csv": 22.4 * 1024,
    "emails.csv": 14.9 * 1024,
    "Churn_Modelling.csv": 659,
    "diabetes.csv": 23,
    "sales_data_sample.csv": 516,
  };
  const v = kb[file];
  return v >= 1024 ? `${(v / 1024).toFixed(1)} MB` : `${Math.round(v)} KB`;
}

export function DatasetCard({ d, usedBy }: { d: Dataset; usedBy?: string }) {
  return (
    <div className="surface overflow-hidden rounded-2xl">
      <div className="flex items-start gap-4 px-5 pt-4 pb-3">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[14px] font-medium text-fg">{d.file}</p>
          <p className="mt-0.5 text-[13px] tabular-nums text-muted">
            {d.rows.toLocaleString("en-IN")} rows × {d.cols} columns · {size(d.file)}
            {usedBy ? ` · used by ${usedBy}` : ""}
          </p>
          <p className="mt-2 text-[14px] leading-6 text-pretty text-muted">{d.about}</p>
          {d.note && <p className="mt-2 text-[13px] leading-5 text-pretty text-bt">{d.note}</p>}
        </div>
        <a
          href={`/data/${d.file}`}
          download
          className="press inline-flex h-8 shrink-0 items-center rounded-lg px-3 text-[13px] font-medium text-fg shadow-[0_0_0_1px_var(--ring-strong)] hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-daa"
        >
          Download
        </a>
      </div>
      <div className="py-1 shadow-[0_-1px_0_var(--ring)]">
        <CurlHint rows={[[`/data/${d.file}`, "save to this folder"]]} prefix="curl -O " />
      </div>
    </div>
  );
}
