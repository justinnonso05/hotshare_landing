import { FALLBACK_RELEASES, GITHUB_REPO, ReleaseAsset, ReleaseEntry } from "@/data/releases";

interface GitHubAssetApi {
  name: string;
  size: number;
  browser_download_url: string;
}

interface GitHubReleaseApi {
  tag_name: string;
  name: string | null;
  body: string | null;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
  assets: GitHubAssetApi[];
}

function formatSizeMb(bytes: number): string {
  if (!bytes || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function formatDate(iso: string | null): string {
  if (!iso) return "Recent";
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "Recent";
  }
}

export async function getReleases(): Promise<ReleaseEntry[]> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_REPO}/releases`,
      {
        headers: {
          Accept: "application/vnd.github+json",
        },
        next: { revalidate: 300 },
      }
    );

    if (!res.ok) {
      return FALLBACK_RELEASES;
    }

    const data = (await res.json()) as GitHubReleaseApi[];
    const published = data.filter((r) => !r.draft && !r.prerelease);
    if (published.length === 0) {
      return FALLBACK_RELEASES;
    }

    // Enrich fallback entries with live GitHub asset sizes and URLs when tags match
    const enriched: ReleaseEntry[] = published.map((gh, idx) => {
      const cleanVersion = gh.tag_name.replace(/^v/i, "");
      const matchingFallback = FALLBACK_RELEASES.find(
        (f) => f.tag.toLowerCase() === gh.tag_name.toLowerCase()
      );

      const winAsset = gh.assets.find((a) => a.name.toLowerCase().endsWith(".exe"));
      const apkAsset = gh.assets.find((a) => a.name.toLowerCase().endsWith(".apk"));

      const assets: ReleaseAsset[] = [
        {
          platform: "windows",
          fileName: winAsset?.name ?? "HotShare-Setup-x64.exe",
          downloadUrl:
            winAsset?.browser_download_url ??
            `https://github.com/${GITHUB_REPO}/releases/download/${gh.tag_name}/HotShare-Setup-x64.exe`,
          sizeLabel: winAsset ? formatSizeMb(winAsset.size) : "~24 MB",
          compatibility: "Windows 10 & 11",
          notes: "Simple one-click installer for your PC. Ready to use right after setup.",
        },
        {
          platform: "android",
          fileName: apkAsset?.name ?? "app-release.apk",
          downloadUrl:
            apkAsset?.browser_download_url ??
            `https://github.com/${GITHUB_REPO}/releases/download/${gh.tag_name}/app-release.apk`,
          sizeLabel: apkAsset ? formatSizeMb(apkAsset.size) : "~62 MB",
          compatibility: "Android 10 and newer",
          notes: "Single app download that works on virtually any modern Android phone or tablet.",
        },
      ];

      if (matchingFallback) {
        return {
          ...matchingFallback,
          isLatest: idx === 0,
          date: formatDate(gh.published_at),
          assets,
        };
      }

      return {
        version: cleanVersion,
        tag: gh.tag_name,
        title: gh.name?.trim() || `HotShare ${gh.tag_name}`,
        date: formatDate(gh.published_at),
        isLatest: idx === 0,
        summary: gh.body?.trim().split("\n")[0] || "Latest HotShare release build.",
        assets,
        changes: [
          {
            category: "Improvement",
            title: "Release Build",
            description: gh.body?.trim() || "Updated Windows and Android release binaries.",
          },
        ],
      };
    });

    return enriched;
  } catch {
    return FALLBACK_RELEASES;
  }
}
