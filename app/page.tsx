import { HeroSection } from "@/components/hero-section"
import { CoupleSection } from "@/components/couple-section"
import { TimelineSection } from "@/components/timeline-section"
import { VenueSection } from "@/components/venue-section"
import { GallerySection } from "@/components/gallery-section"
import { GiftSection } from "@/components/gift-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { MusicPlayer } from "@/components/music-player"
import { ScrollProgress } from "@/components/scroll-progress"
import { FloatingHearts } from "@/components/floating-hearts"

export default function WeddingPage() {
  return (
    <main className="min-h-screen relative">
      <ScrollProgress />
      <FloatingHearts />
      <Navigation />
      <HeroSection />
      <CoupleSection />
      <TimelineSection />
      <VenueSection />
      <GallerySection />
      <GiftSection />
      <Footer />
      <MusicPlayer />
    </main>
  )
}
