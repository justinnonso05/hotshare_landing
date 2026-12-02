"use client";

import { motion } from "framer-motion";
import {
  ClipboardCheck,
  FolderTree,
  Gauge,
  QrCode,
  Radio,
  Repeat,
} from "lucide-react";

const FEATURES = [
  {
    icon: Gauge,
    title: "20–40+ MB/s Local Streaming",
    description:
      "Pure Dart WebSocket byte pipeline with 12 MB credit-window flow control and automatic offset resumption on interrupted transfers.",
    badge: "Line Rate",
  },
  {
    icon: Repeat,
    title: "Full Symmetric P2P Topology",
    description:
      "Transfer freely across Android to Windows, Android to Android, and Windows to Windows with identical speed and security.",
    badge: "Cross-Platform",
  },
  {
    icon: Radio,
    title: "Hotspot, Tethering & Pocket MiFi",
    description:
      "Active TCP subnet scanner and unicast UDP beacons connect reliably even when AP Client Isolation blocks standard broadcasts.",
    badge: "SubnetScanner",
  },
  {
    icon: ClipboardCheck,
    title: "Encrypted Clipboard Sync",
    description:
      "Copies made on Windows sync automatically to paired phones, with one-tap Android send, pin/undo history, and password filtering.",
    badge: "Privacy-First",
  },
  {
    icon: QrCode,
    title: "One-Step QR & PIN Pairing",
    description:
      "Scan a QR code from Android to discover, connect, and verify Ed25519 keys in a single tap—zero manual IP entry required.",
    badge: "Ed25519",
  },
  {
    icon: FolderTree,
    title: "Recursive Folders & OS Shell",
    description:
      "Send entire directory trees intact with drag-and-drop, Windows Explorer Send-To integration, and Android Share Sheet support.",
    badge: "Native OS",
  },
];

export function FeaturesBento() {
  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="mb-12 max-w-2xl">
        <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#e5231b]">
          Architecture &amp; Capabilities
        </p>
        <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#141212] sm:text-4xl">
          Built for speed on local radio links.
        </h2>
        <p className="mt-3 text-base text-[#52525b]">
          Every byte stays strictly between your devices over your local Wi-Fi, mobile
          hotspot, or pocket router.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-surface group rounded-[24px] p-6 transition-all duration-200 hover:border-black/[0.15]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/[0.08] bg-[#f4f4f5] text-[#e5231b] transition-transform duration-200 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono-tech rounded-full border border-black/[0.08] bg-[#f4f4f5] px-2.5 py-1 text-[11px] font-medium text-[#71717a]">
                  {feature.badge}
                </span>
              </div>

              <h3 className="font-display mt-5 text-lg font-bold text-[#141212]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525b]">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
