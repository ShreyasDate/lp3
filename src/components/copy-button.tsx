"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

async function writeClipboard(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  area.remove();
}

type Props = {
  text: string;
  label: string;
  showText?: boolean;
  className?: string;
};

export function CopyButton({ text, label, showText = false, className = "" }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await writeClipboard(text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={showText ? undefined : label}
      className={`press inline-flex items-center justify-center gap-1.5 rounded-lg text-muted hover:bg-hover hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-daa ${
        showText ? "h-8 pr-3 pl-2.5 text-[13px] font-medium" : "size-9"
      } ${copied ? "text-fg" : ""} ${className}`}
    >
      <span className="icon-swap grid place-items-center">
        <CopyIcon data-hidden={copied} />
        <CheckIcon data-hidden={!copied} />
      </span>
      {showText && (
        <span className="grid">
          <span className="col-start-1 row-start-1 transition-opacity duration-150" style={{ opacity: copied ? 0 : 1 }}>
            Copy
          </span>
          <span className="col-start-1 row-start-1 transition-opacity duration-150" style={{ opacity: copied ? 1 : 0 }}>
            Copied
          </span>
        </span>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
