export type ChangeCategory = "Feature" | "Improvement" | "Fix";

export interface ChangeItem {
  category: ChangeCategory;
  title: string;
  description: string;
}

export interface ReleaseAsset {
  platform: "windows" | "android";
  fileName: string;
  downloadUrl: string;
  sizeLabel: string;
  compatibility: string;
  notes: string;
}

export interface ReleaseEntry {
  version: string;
  tag: string;
  title: string;
  date: string;
  isLatest?: boolean;
  summary: string;
  assets: ReleaseAsset[];
  changes: ChangeItem[];
}

export const GITHUB_REPO = "justinnonso05/hotshare";
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;

export const FALLBACK_RELEASES: ReleaseEntry[] = [
  {
    version: "1.1.0",
    tag: "v1.1.0",
    title: "Clipboard Sync & One-Step QR Pairing",
    date: "December 2026",
    isLatest: true,
    summary:
      "Introduces encrypted local clipboard synchronization across paired devices, instant camera QR code pairing, and large APK transfer reliability improvements.",
    assets: [
      {
        platform: "windows",
        fileName: "HotShare-Setup-x64.exe",
        downloadUrl: `${GITHUB_URL}/releases/latest/download/HotShare-Setup-x64.exe`,
        sizeLabel: "~24 MB",
        compatibility: "Windows 10 & 11",
        notes: "Simple one-click installer for your PC. Sets up shortcuts automatically so you can start sharing right away.",
      },
      {
        platform: "android",
        fileName: "app-release.apk",
        downloadUrl: `${GITHUB_URL}/releases/latest/download/app-release.apk`,
        sizeLabel: "~62 MB",
        compatibility: "Android 10 and newer",
        notes: "Single app download that works on virtually any modern Android phone or tablet.",
      },
    ],
    changes: [
      {
        category: "Feature",
        title: "Encrypted Clipboard Sync",
        description:
          "Text copied on Windows automatically syncs to paired Android devices, with one-tap clipboard sending from Android, pin/delete undo, search, and a full-text View-All modal.",
      },
      {
        category: "Feature",
        title: "One-Step QR Code Connection & Pairing",
        description:
          "Scan a QR code directly from Android to connect and pair in one step without typing a 6-digit PIN or extra confirmation prompts.",
      },
      {
        category: "Improvement",
        title: "Accurate Peer Platform Topology",
        description:
          "Mobile radar view now displays exact Windows PC or Android icons for paired peers regardless of custom device names.",
      },
      {
        category: "Improvement",
        title: "Refined Ember Glass Modals & Sheets",
        description:
          "Unified modal widths on Windows, added drag handles to Android bottom sheets, and improved mobile View-All modal spacing.",
      },
      {
        category: "Fix",
        title: "Large APK Resume Deadlock",
        description:
          "Fixed a credit-window deadlock when resuming partial transfers over 12 MB and extended completion timeouts for large Android scoped-storage writes.",
      },
    ],
  },
  {
    version: "1.0.0",
    tag: "v1.0.0",
    title: "Initial Public Release",
    date: "November 2026",
    isLatest: false,
    summary:
      "Zero-cloud, line-rate P2P file and recursive folder transfer engine across Windows and Android with cryptographic Ed25519 pairing.",
    assets: [
      {
        platform: "windows",
        fileName: "HotShare-Setup-x64.exe",
        downloadUrl: `${GITHUB_URL}/releases/download/v1.0.0/HotShare-Setup-x64.exe`,
        sizeLabel: "~23 MB",
        compatibility: "Windows 10 / 11 (64-bit)",
        notes: "Inno Setup installer with system tray and Windows Explorer context menu.",
      },
      {
        platform: "android",
        fileName: "app-release.apk",
        downloadUrl: `${GITHUB_URL}/releases/download/v1.0.0/app-release.apk`,
        sizeLabel: "~58 MB",
        compatibility: "Android 10.0+ (Universal APK)",
        notes: "Foreground service, native Share Sheet target, and MediaStore indexing.",
      },
    ],
    changes: [
      {
        category: "Feature",
        title: "20–40+ MB/s Streaming Pipeline",
        description:
          "Pure Dart WebSocket byte pipeline with 12 MB credit-window flow control and SHA-256 chunked integrity verification.",
      },
      {
        category: "Feature",
        title: "Full Cross-Platform P2P",
        description:
          "Seamless peer-to-peer transfers across Android to Windows, Android to Android, and Windows to Windows.",
      },
      {
        category: "Feature",
        title: "Hotspot, Tethering & Pocket MiFi Scanner",
        description:
          "Active TCP subnet sweeper and unicast UDP beacons connect reliably even when AP Client Isolation blocks broadcasts.",
      },
      {
        category: "Feature",
        title: "Recursive Folder Transfers & Resumption",
        description:
          "Send entire directory trees with preserved subfolder structures and automatic byte-offset resumption after disconnects.",
      },
    ],
  },
];
