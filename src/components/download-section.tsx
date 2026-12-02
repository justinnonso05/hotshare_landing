"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowDownToLine, CheckCircle2, Shield } from "lucide-react";
import { ReleaseAsset, ReleaseEntry } from "@/data/releases";
import { AndroidAnimatedIcon, WindowsAnimatedIcon } from "@/components/os-icons";

interface DownloadSectionProps {
  latestRelease: ReleaseEntry;
}

function detectClientPlatform(): "windows" | "android" | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("android")) return "android";
  if (ua.includes("windows")) return "windows";
  return null;
}

const emptySubscribe = () => () => {};

export function DownloadSection({ latestRelease }: DownloadSectionProps) {
  const detectedOs = React.useSyncExternalStore(
    emptySubscribe,
    detectClientPlatform,
    () => null
  );
  const [hoveredPlatform, setHoveredPlatform] = React.useState<"windows" | "android" | null>(null);

  return (
    <section id="downloads" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#e5231b]">
            Latest Release • {latestRelease.tag}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#141212] sm:text-4xl">
            Download HotShare
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#52525b]">
          Self-contained builds with zero external runtime dependencies. Verified directly
          from {latestRelease.tag} ({latestRelease.date}).
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {latestRelease.assets.map((asset: ReleaseAsset) => {
          const isWindows = asset.platform === "windows";
          const isRecommended = detectedOs === asset.platform;
          const isHovered = hoveredPlatform === asset.platform;

          return (
            <motion.a
              key={asset.platform}
              href={asset.downloadUrl}
              onMouseEnter={() => setHoveredPlatform(asset.platform)}
              onMouseLeave={() => setHoveredPlatform(null)}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="glass-surface-strong group relative flex flex-col justify-between rounded-[28px] p-7 sm:p-8 transition-colors duration-200 hover:border-black/[0.16]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl border transition-colors duration-200 ${
                      isWindows
                        ? "border-[#e5231b]/20 bg-[#e5231b]/[0.06] text-[#e5231b]"
                        : "border-[#16a34a]/20 bg-[#16a34a]/[0.06] text-[#16a34a]"
                    }`}
                  >
                    {isWindows ? (
                      <WindowsAnimatedIcon hovered={isHovered} className="h-9 w-9" />
                    ) : (
                      <AndroidAnimatedIcon hovered={isHovered} className="h-9 w-9" />
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    {isRecommended && (
                      <span className="rounded-full bg-[#e5231b] px-3 py-1 text-[11px] font-semibold text-white">
                        Recommended for your device
                      </span>
                    )}
                    <span className="font-mono-tech rounded-full border border-black/[0.08] bg-[#f4f4f5] px-3 py-1 text-xs font-medium text-[#52525b]">
                      {latestRelease.tag} {asset.sizeLabel ? `• ${asset.sizeLabel}` : ""}
                    </span>
                  </div>
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold text-[#141212]">
                  {isWindows ? "HotShare for Windows" : "HotShare for Android"}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#52525b]">
                  {asset.compatibility}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#71717a]">
                  {asset.notes}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-black/[0.06] pt-5">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono-tech text-xs font-medium text-[#141212]">
                    {asset.fileName}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#71717a]">
                    <Shield className="h-3 w-3 text-[#16a34a]" />
                    Direct signed release asset
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full bg-[#141212] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 group-hover:bg-[#e5231b]">
                  <motion.span
                    animate={isHovered ? { y: [0, 3, 0] } : { y: 0 }}
                    transition={{ duration: 0.7, repeat: isHovered ? Infinity : 0 }}
                  >
                    <ArrowDownToLine className="h-4 w-4" />
                  </motion.span>
                  <span>Download</span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-4 text-[11px] text-[#71717a]">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-[#16a34a]" />
                  Offline installer
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-[#16a34a]" />
                  Zero telemetry
                </span>
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
