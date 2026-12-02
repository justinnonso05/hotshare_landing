import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ChangeCategory, ReleaseEntry } from "@/data/releases";

interface ChangelogPreviewProps {
  latestRelease: ReleaseEntry;
}

const CATEGORY_STYLES: Record<ChangeCategory, string> = {
  Feature: "border-[#e5231b]/25 bg-[#e5231b]/10 text-[#e5231b]",
  Improvement: "border-[#ff7a1a]/30 bg-[#ff7a1a]/10 text-[#c2540a]",
  Fix: "border-[#16a34a]/25 bg-[#16a34a]/10 text-[#16a34a]",
};

export function ChangelogPreview({ latestRelease }: ChangelogPreviewProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="glass-surface-strong rounded-[28px] p-7 sm:p-10">
        <div className="flex flex-col gap-4 border-b border-black/[0.06] pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#e5231b]">
              <Sparkles className="h-3.5 w-3.5" />
              Release Notes
            </div>
            <h2 className="font-display mt-1.5 text-2xl font-bold text-[#141212] sm:text-3xl">
              {latestRelease.tag} — {latestRelease.title}
            </h2>
            <p className="mt-1 text-sm text-[#52525b]">
              {latestRelease.summary}
            </p>
          </div>

          <Link
            href="/changelog"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f4f4f5] px-5 py-2.5 text-sm font-semibold text-[#141212] transition-colors hover:bg-[#e4e4e7]"
          >
            All Releases
            <ArrowRight className="h-4 w-4 text-[#e5231b]" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {latestRelease.changes.slice(0, 4).map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-black/[0.06] bg-[#fafafa] p-4"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`font-mono-tech rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${CATEGORY_STYLES[item.category]}`}
                >
                  {item.category}
                </span>
                <h3 className="font-display text-sm font-bold text-[#141212]">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#52525b]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
