import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-[13px] text-muted">404</p>
      <h1 className="mt-2 text-[22px] font-semibold">No practical here</h1>
      <p className="mt-2 text-[15px] text-muted">Pick one from the list instead.</p>
      <Link
        href="/"
        className="press mt-6 inline-flex h-9 items-center rounded-lg px-3.5 text-[14px] font-medium surface focus-visible:outline-2 focus-visible:outline-daa"
      >
        All practicals
      </Link>
    </main>
  );
}
