import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-serif text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-slate-600">The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
      <div className="mt-6 flex justify-center gap-4">
        <Link href="/" className="font-semibold text-brand hover:underline">Home</Link>
        <Link href="/news" className="font-semibold text-brand hover:underline">News</Link>
        <Link href="/find-a-trial" className="font-semibold text-brand hover:underline">Find a trial</Link>
      </div>
    </div>
  );
}
