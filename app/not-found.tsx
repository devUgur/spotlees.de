import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="font-display text-6xl text-brand">404</p>
      <h1 className="mt-4 text-3xl">Diese Seite gibt es nicht.</h1>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-12 items-center rounded-full bg-action px-7 font-semibold text-ink transition-colors hover:bg-action-deep"
      >
        Zur Startseite
      </Link>
    </div>
  );
}
