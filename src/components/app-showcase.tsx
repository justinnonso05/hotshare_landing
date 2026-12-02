"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const HIGHLIGHTS = [
  "Automatic peer discovery across hotspots, Wi-Fi, and MiFi routers",
  "One-step QR code or 6-digit PIN pairing with Ed25519 keys",
  "20–40+ MB/s streaming with automatic resume and SHA-256 checks",
];

export function AppShowcase() {
  return (
    <section id="showcase" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-5"
        >
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#e5231b]">
            HotShare Desktop &amp; Mobile
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#141212] sm:text-4xl">
            Your local P2P command center
          </h2>
          <p className="text-base leading-relaxed text-[#52525b]">
            Open HotShare on both devices and they find each other automatically on the
            same local network. Drag and drop files or folders, sync copied text in real
            time, and monitor live transfer throughput.
          </p>

          <ul className="space-y-3 pt-2">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#52525b]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e5231b]/10 text-[#e5231b]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <div className="glass-surface-strong rounded-[28px] p-3 sm:p-5 bg-[#f5f5f7]/80">
            <div className="overflow-hidden rounded-[20px] border border-black/10 shadow-lg">
              <Image
                src="/hotshare_ss.png"
                alt="HotShare desktop application connected to Android"
                width={1020}
                height={700}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
