import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="shell flex min-h-screen flex-col items-start justify-center gap-5">
      <h1 className="title">We can&apos;t find that page</h1>
      <p className="lead">The link may be out of date, or the page may not be published yet.</p>
      <Link href="/" className="font-semibold text-electric underline underline-offset-4">
        Go to the homepage
      </Link>
    </main>
  );
}
