import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold text-slate-900">404</h1>
        <p className="text-lg text-slate-600">Page not found</p>
        <Link
          href="/"
          className="inline-block rounded-full bg-emerald-700 px-6 py-2 text-white transition hover:bg-emerald-800"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
