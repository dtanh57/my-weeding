"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const galleryImages = [
  { src: "/vietnamese-couple-pre-wedding-photo-romantic-outdo.jpg", alt: "Ảnh cưới 1" },
  { src: "/vietnamese-couple-wedding-ao-dai-traditional.jpg", alt: "Ảnh cưới 2" },
  { src: "/couple-holding-hands-wedding-ring-closeup.jpg", alt: "Ảnh cưới 3" },
  { src: "/bride-in-ao-dai-elegant-portrait-vietnamese.jpg", alt: "Ảnh cưới 4" },
  { src: "/groom-in-suit-elegant-portrait-vietnamese.jpg", alt: "Ảnh cưới 5" },
  { src: "/couple-dancing-romantic-sunset-wedding-photo.jpg", alt: "Ảnh cưới 6" },
]

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <section id="gallery" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p
            className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Khoảnh khắc của chúng tôi
          </p>
          <h2 className="text-4xl md:text-5xl font-light text-foreground">Album Ảnh Cưới</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {galleryImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image.src)}
              className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-foreground/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-background hover:text-background/80 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="relative max-w-4xl max-h-[80vh] w-full h-full">
              <Image src={selectedImage || "/placeholder.svg"} alt="Ảnh phóng to" fill className="object-contain" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
