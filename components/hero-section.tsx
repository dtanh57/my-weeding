"use client"

import { Heart } from "lucide-react"
import { AnimatedSection } from "./animated-section"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/romantic-wedding-couple-elegant-photo-soft-lightin.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>

      <div className="relative z-10 text-center px-4 py-20">
        <AnimatedSection animation="fade" delay={200}>
          <p
            className="text-sm md:text-base tracking-[0.3em] uppercase text-muted-foreground mb-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Trân trọng kính mời
          </p>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={400}>
          <div className="mb-6">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-foreground mb-2">Tuấn Anh</h1>
            <div className="flex items-center justify-center gap-4 my-4">
              <span className="w-16 md:w-24 h-px bg-primary/50" />
              <Heart className="w-6 h-6 text-primary fill-primary animate-pulse" />
              <span className="w-16 md:w-24 h-px bg-primary/50" />
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-foreground">Thanh Huyền</h1>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={600}>
          <div className="mt-12">
            <p
              className="text-base md:text-lg text-muted-foreground mb-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Chúng tôi sẽ tổ chức lễ cưới vào
            </p>
            <p className="text-2xl md:text-3xl font-medium text-primary">29 . 12 . 2025</p>
            <p className="text-sm text-muted-foreground mt-1" style={{ fontFamily: "var(--font-montserrat)" }}>
              (Nhằm ngày 09 tháng 11 năm Ất Tỵ)
            </p>
            <p className="text-sm text-muted-foreground mt-2" style={{ fontFamily: "var(--font-montserrat)" }}>
              Thứ Hai | 10:30 Sáng
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade" delay={800}>
          <div className="mt-16 animate-bounce">
            <a href="#couple" className="text-primary">
              <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
