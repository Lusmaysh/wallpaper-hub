import { HeroSection } from "@/components/hero-section"
import { StorySection } from "@/components/story-section"
import { WallpaperShowcase } from "@/components/wallpaper-showcase"
import { DirectorySection } from "@/components/directory-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950">
      <HeroSection />
      <StorySection />
      <WallpaperShowcase />
      <DirectorySection />
      <Footer />
    </main>
  )
}
