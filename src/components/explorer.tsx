"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CopyButton } from "./copy-button";
import { SearchIcon } from "./icons";

export type Item = {
  n: number;
  slug: string;
  group: "daa" | "ml" | "bt";
  groupName: string;
  lang: string;
  ps: string;
  note: string | null;
  code: string;
  copyLabel: string;
};

const dot = { daa: "bg-daa", ml: "bg-ml", bt: "bg-bt" };

export function Explorer({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      if (e.key === "/" && !target.closest("input, textarea")) {
        e.preventDefault();
        input.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const visible = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return items;
    return items.filter((p) => {
      const hay = `${p.n} ${p.slug} ${p.lang} ${p.groupName} ${p.ps}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [items, query]);

  const sections = (["daa", "ml", "bt"] as const)
    .map((g) => ({ g, list: visible.filter((p) => p.group === g) }))
    .filter((s) => s.list.length);

  return (
    <div>
      <label className="surface flex h-11 items-center gap-2.5 rounded-xl px-3.5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-daa">
        <SearchIcon className="shrink-0 text-faint" />
        <span className="sr-only">Search practicals</span>
        <input
          ref={input}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && setQuery("")}
          placeholder="Search a word from your slip, e.g. huffman, spam, gas"
          className="min-w-0 flex-1 bg-transparent text-[15px] text-fg outline-none placeholder:text-faint"
          spellCheck={false}
          autoComplete="off"
        />
        <kbd className="hidden rounded-md px-1.5 py-0.5 font-mono text-[12px] text-faint shadow-[0_0_0_1px_var(--ring)] sm:block">
          /
        </kbd>
      </label>

      {sections.length === 0 && (
        <p className="mt-10 text-center text-[15px] text-muted">
          Nothing matches “{query}”. Try one word from the problem statement.
        </p>
      )}

      {sections.map(({ g, list }) => (
        <section key={g} className="mt-10" aria-labelledby={`h-${g}`}>
          <h2 id={`h-${g}`} className="mb-3 flex items-center gap-2 text-[13px] font-medium text-muted">
            <span className={`size-1.5 rounded-full ${dot[g]}`} aria-hidden />
            {list[0].groupName}
            <span className="tabular-nums text-faint">{list.length}</span>
          </h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {list.map((p) => (
              <li
                key={p.slug}
                className="card surface relative flex gap-2 rounded-2xl p-1.5 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-daa"
              >
                <div className="min-w-0 flex-1 py-2.5 pl-3">
                  <div className="flex items-center gap-2 font-mono text-[12px] text-muted">
                    <span className="tabular-nums font-medium text-fg">{String(p.n).padStart(2, "0")}</span>
                    <span>{p.slug}</span>
                    <span className="text-faint" aria-hidden>
                      ·
                    </span>
                    <span>{p.lang}</span>
                    {p.note && <span className="ml-auto truncate font-sans text-faint">{p.note}</span>}
                  </div>
                  <Link
                    href={`/${p.slug}`}
                    className="mt-2 line-clamp-3 text-[15px] leading-6 text-pretty text-fg outline-none after:absolute after:inset-0 after:rounded-2xl"
                  >
                    {p.ps}
                  </Link>
                </div>
                <CopyButton text={p.code} label={p.copyLabel} className="relative z-10 shrink-0" />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
