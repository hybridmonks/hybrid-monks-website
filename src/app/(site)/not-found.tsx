import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/navigation/header";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="shell flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20 outline-none">
        <h1 className="title">We can&apos;t find that page</h1>
        <p className="lead">The link may be out of date, or the page may not be published yet.</p>
        <ButtonLink href="/">Go to the Homepage</ButtonLink>
      </main>
      <Footer />
    </>
  );
}
