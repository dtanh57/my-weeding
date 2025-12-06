import { HeroSection } from "@/components/hero-section"
import { CoupleSection } from "@/components/couple-section"
import { TimelineSection } from "@/components/timeline-section"
import { VenueSection } from "@/components/venue-section"
import { GallerySection } from "@/components/gallery-section"
import { GiftSection } from "@/components/gift-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function WeddingPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <CoupleSection />
      <TimelineSection />
      <VenueSection />
      <GallerySection />
      <GiftSection />
      <Footer />
    </main>
  )
}
