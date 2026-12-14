"use client";

import { CopyButton } from "./copy-button";
import { useHost } from "./host";

export function CurlHint({ rows, prefix = "curl " }: { rows: [string, string][]; prefix?: string }) {
  const host = useHost() ?? "site";
  return (
    <ul className="divide-y divide-[var(--ring)]">
      {rows.map(([path, note]) => {
        const cmd = `${prefix}${host}${path}`;
        return (
          <li key={path} className="flex items-center gap-3 py-1.5 pl-4 pr-1.5">
            <code className="min-w-0 flex-1 truncate font-mono text-[13px] text-fg">
              <span className="text-faint select-none">$ </span>
              {cmd}
            </code>
            <span className="hidden text-[13px] text-muted sm:block">{note}</span>
            <CopyButton text={cmd} label={`Copy command ${cmd}`} />
          </li>
        );
      })}
    </ul>
  );
}
