"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowDownToLine, Calendar, Tag } from "lucide-react";
import { ChangeCategory, ReleaseEntry } from "@/data/releases";
import { AndroidAnimatedIcon, WindowsAnimatedIcon } from "@/components/os-icons";

interface ChangelogTimelineProps {
  releases: ReleaseEntry[];
}

const FILTERS: Array<"All" | ChangeCategory> = ["All", "Feature", "Improvement", "Fix"];

const CATEGORY_STYLES: Record<ChangeCategory, string> = {
  Feature: "border-[#e5231b]/25 bg-[#e5231b]/10 text-[#e5231b]",
  Improvement: "border-[#ff7a1a]/30 bg-[#ff7a1a]/10 text-[#c2540a]",
  Fix: "border-[#16a34a]/25 bg-[#16a34a]/10 text-[#16a34a]",
};

export function ChangelogTimeline({ releases }: ChangelogTimelineProps) {
  const [filter, setFilter] = React.useState<"All" | ChangeCategory>("All");

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-[#141212] text-white"
                  : "bg-[#f4f4f5] text-[#52525b] hover:bg-[#e4e4e7] hover:text-[#141212]"
              }`}
            >
              {f === "All" ? "All Changes" : `${f}s`}
            </button>
          );
        })}
      </div>

      {/* Release Cards */}
      <div className="space-y-8">
        {releases.map((release, idx) => {
          const visibleChanges =
            filter === "All"
              ? release.changes
              : release.changes.filter((c) => c.category === filter);

          if (visibleChanges.length === 0) return null;

          return (
            <motion.article
              key={release.tag}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-surface-strong rounded-[28px] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4 border-b border-black/[0.06] pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e5231b] px-3 py-1 font-mono-tech text-xs font-semibold text-white">
                      <Tag className="h-3 w-3" />
                      {release.tag}
                    </span>
                    {release.isLatest && (
                      <span className="rounded-full border border-[#16a34a]/30 bg-[#16a34a]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#16a34a]">
                        Latest
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#71717a]">
                      <Calendar className="h-3.5 w-3.5" />
                      {release.date}
                    </span>
                  </div>

                  <h2 className="font-display mt-3 text-2xl font-bold text-[#141212]">
                    {release.title}
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm text-[#52525b]">
                    {release.summary}
                  </p>
                </div>

                {/* Direct Build Downloads for this Release */}
                <div className="flex flex-wrap gap-2.5">
                  {release.assets.map((asset) => (
                    <a
                      key={asset.platform}
                      href={asset.downloadUrl}
                      className="inline-flex items-center gap-2 rounded-full bg-[#f4f4f5] px-4 py-2 text-xs font-semibold text-[#141212] transition-colors hover:bg-[#e4e4e7]"
                    >
                      {asset.platform === "windows" ? (
                        <WindowsAnimatedIcon className="h-4 w-4 text-[#e5231b]" />
                      ) : (
                        <AndroidAnimatedIcon className="h-4 w-4 text-[#16a34a]" />
                      )}
                      <span>
                        {asset.platform === "windows" ? "Windows .exe" : "Android .apk"}
                      </span>
                      <ArrowDownToLine className="h-3.5 w-3.5 text-[#71717a]" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Change Items */}
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {visibleChanges.map((item) => (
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
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
