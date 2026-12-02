import { AppShowcase } from "@/components/app-showcase";
import { ChangelogPreview } from "@/components/changelog-preview";
import { DownloadSection } from "@/components/download-section";
import { FeaturesBento } from "@/components/features-bento";
import { Footer } from "@/components/footer";
import { HeroRadar } from "@/components/hero-radar";
import { Navbar } from "@/components/navbar";
import { getReleases } from "@/lib/github";

export default async function HomePage() {
  const releases = await getReleases();
  const latestRelease = releases[0];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroRadar latestTag={latestRelease.tag} />
        <AppShowcase />
        <DownloadSection latestRelease={latestRelease} />
        <FeaturesBento />
        <ChangelogPreview latestRelease={latestRelease} />
      </main>
      <Footer />
    </div>
  );
}
