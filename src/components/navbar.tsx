"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { GITHUB_URL } from "@/data/releases";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/[0.06] bg-white/75 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <Image
            src="/icon.png"
            alt="HotShare"
            width={28}
            height={28}
            className="rounded-lg transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-[17px] font-bold tracking-tight text-[#141212]">
            HotShare
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525b]">
          <Link href="/#features" className="hover:text-[#141212] transition-colors">
            Features
          </Link>
          <Link href="/#showcase" className="hover:text-[#141212] transition-colors">
            Overview
          </Link>
          <Link href="/#downloads" className="hover:text-[#141212] transition-colors">
            Downloads
          </Link>
          <Link
            href="/changelog"
            className={`transition-colors ${
              pathname === "/changelog"
                ? "text-[#e5231b] font-semibold"
                : "hover:text-[#141212]"
            }`}
          >
            Changelog
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#141212] transition-colors"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/changelog"
            className="md:hidden rounded-full bg-[#f4f4f5] px-3.5 py-2 text-xs font-semibold text-[#141212] hover:bg-[#e4e4e7] transition-colors"
          >
            Changelog
          </Link>
          <Link
            href="/#downloads"
            className="inline-flex items-center gap-2 rounded-full bg-[#141212] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#272424]"
          >
            <span>Download</span>
            <ArrowDownToLine className="h-3.5 w-3.5" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
