"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { AnimatedSection } from "./animated-section"

const galleryImages = [
  { src: "/vietnamese-couple-pre-wedding-romantic-outdoor-pho.jpg", alt: "Ảnh cưới 1" },
  { src: "/vietnamese-couple-wedding-ao-dai-traditional-elega.jpg", alt: "Ảnh cưới 2" },
  { src: "/couple-holding-hands-wedding-ring-closeup-romantic.jpg", alt: "Ảnh cưới 3" },
  { src: "/bride-in-red-ao-dai-elegant-portrait-vietnamese.jpg", alt: "Ảnh cưới 4" },
  { src: "/groom-in-suit-elegant-portrait-vietnamese-wedding.jpg", alt: "Ảnh cưới 5" },
  { src: "/couple-dancing-romantic-sunset-wedding-photo.jpg", alt: "Ảnh cưới 6" },
  { src: "/vietnamese-wedding-ceremony-traditional-beautiful.jpg", alt: "Ảnh cưới 7" },
  { src: "/couple-laughing-happy-engagement-photo-outdoor.jpg", alt: "Ảnh cưới 8" },
  { src: "/wedding-bouquet-bride-hands-romantic.jpg", alt: "Ảnh cưới 9" },
]

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? galleryImages.length - 1 : selectedIndex - 1)
    }
  }

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === galleryImages.length - 1 ? 0 : selectedIndex + 1)
    }
  }

  return (
    <section id="gallery" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <p
              className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Khoảnh khắc của chúng tôi
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-foreground">Album Ảnh Cưới</h2>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {galleryImages.map((image, index) => (
            <AnimatedSection key={index} animation="zoom-in" delay={index * 100}>
              <button
                onClick={() => setSelectedIndex(index)}
                className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer w-full"
              >
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
              </button>
            </AnimatedSection>
          ))}
        </div>

        {/* Lightbox với navigation */}
        {selectedIndex !== null && (
          <div
            className="fixed inset-0 bg-foreground/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 text-background hover:text-background/80 transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Nút Previous */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-background hover:text-background/80 transition-colors bg-foreground/20 rounded-full p-2"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            {/* Nút Next */}
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-background hover:text-background/80 transition-colors bg-foreground/20 rounded-full p-2"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div className="relative max-w-4xl max-h-[80vh] w-full h-full" onClick={(e) => e.stopPropagation()}>
              <Image
                src={galleryImages[selectedIndex].src || "/placeholder.svg"}
                alt={galleryImages[selectedIndex].alt}
                fill
                className="object-contain"
              />
            </div>

            {/* Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedIndex(index)
                  }}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === selectedIndex ? "bg-background" : "bg-background/40"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
