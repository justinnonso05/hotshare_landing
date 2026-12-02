import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ChangelogTimeline } from "@/components/changelog-timeline";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getReleases } from "@/lib/github";

export const metadata = {
  title: "Changelog — HotShare",
  description: "Release notes, new features, and fixes for HotShare Windows and Android builds.",
};

export default async function ChangelogPage() {
  const releases = await getReleases();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-12 pb-24 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <div className="mt-6 mb-10">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-warm)]">
            Version History
          </p>
          <h1 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Changelog &amp; Releases
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)]">
            Every update, performance optimization, and platform integration shipped for
            HotShare across Windows and Android.
          </p>
        </div>

        <ChangelogTimeline releases={releases} />
      </main>
      <Footer />
    </div>
  );
}
