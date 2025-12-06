"use client"

import { Heart } from "lucide-react"
import { AnimatedSection } from "./animated-section"

export function Footer() {
  return (
    <footer className="py-12 bg-background border-t border-border">
      <div className="container mx-auto px-4 text-center">
        <AnimatedSection animation="fade-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-2xl md:text-3xl font-light text-foreground">Tuấn Anh</span>
            <Heart className="w-5 h-5 text-primary fill-primary" />
            <span className="text-2xl md:text-3xl font-light text-foreground">Thanh Huyền</span>
          </div>
          <p className="text-muted-foreground mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
            29 . 12 . 2025
          </p>
          <p className="text-sm text-muted-foreground" style={{ fontFamily: "var(--font-montserrat)" }}>
            Cảm ơn bạn đã ghé thăm thiệp mời của chúng tôi
          </p>
        </AnimatedSection>
      </div>
    </footer>
  )
}
