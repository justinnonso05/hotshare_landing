import Image from "next/image";
import Link from "next/link";
import { GITHUB_URL } from "@/data/releases";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--glass-stroke)] py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <Image
            src="/icon.png"
            alt="HotShare"
            width={26}
            height={26}
            className="rounded-md"
          />
          <div className="text-xs text-[var(--text-secondary)]">
            <span className="font-display font-semibold text-[var(--text-primary)]">
              HotShare
            </span>{" "}
            • Zero-Cloud Local P2P Transfer • MIT License
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs font-medium text-[var(--text-secondary)]">
          <Link href="/#downloads" className="hover:text-[var(--text-primary)] transition-colors">
            Downloads
          </Link>
          <Link href="/changelog" className="hover:text-[var(--text-primary)] transition-colors">
            Changelog
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
