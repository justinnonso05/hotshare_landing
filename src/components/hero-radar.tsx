"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownToLine, History } from "lucide-react";
import { CursorParticles } from "@/components/cursor-particles";

interface HeroRadarProps {
  latestTag: string;
}

export function HeroRadar({ latestTag }: HeroRadarProps) {
  return (
    <section className="relative overflow-hidden bg-white border-b border-black/[0.05]">
      {/* Interactive School-of-Fish Particle Canvas (Desktop only) */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <CursorParticles />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pt-24 pb-28 text-center sm:px-6 lg:pt-32 lg:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 mb-6"
        >
          <Image
            src="/icon.png"
            alt="HotShare"
            width={24}
            height={24}
            className="rounded-md"
          />
          <span className="font-display text-base font-semibold tracking-tight text-[#141212]">
            HotShare
          </span>
          <span className="font-mono-tech rounded-full border border-black/[0.08] bg-[#f4f4f5] px-2.5 py-0.5 text-[11px] font-medium text-[#52525b]">
            {latestTag}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-bold tracking-tight text-[#141212] sm:text-6xl lg:text-[64px] leading-[1.06]"
        >
          Direct local transfers at{" "}
          <span className="text-[#e5231b]">hardware line speed.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#52525b]"
        >
          Move files, recursive folders, and synced clipboard text across Windows and
          Android over local Wi-Fi, mobile hotspots, or pocket MiFi—with zero cloud
          servers and zero cables.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href="#downloads"
            className="inline-flex items-center gap-2 rounded-full bg-[#e5231b] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#c81e17]"
          >
            <ArrowDownToLine className="h-4 w-4" />
            <span>Download</span>
          </a>

          <Link
            href="/changelog"
            className="inline-flex items-center gap-2 rounded-full bg-[#f4f4f5] px-7 py-3.5 text-sm font-semibold text-[#141212] transition-colors duration-200 hover:bg-[#e4e4e7]"
          >
            <History className="h-4 w-4 text-[#52525b]" />
            <span>View Changelog</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
