"use client"

import Image from "next/image"
import { Heart } from "lucide-react"
import { AnimatedSection } from "./animated-section"

export function CoupleSection() {
  return (
    <section id="couple" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <p
              className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Cô dâu & Chú rể
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-foreground">Chúng Tôi</h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 max-w-5xl mx-auto">
          {/* Chú rể */}
          <AnimatedSection animation="fade-right" delay={200}>
            <div className="text-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto mb-8">
                <div className="absolute inset-0 rounded-full border-2 border-primary/30" />
                <Image
                  src="/handsome-vietnamese-groom-portrait-elegant-suit.jpg"
                  alt="Tuấn Anh"
                  fill
                  className="rounded-full object-cover p-2"
                />
              </div>
              <h3 className="text-3xl md:text-4xl font-medium text-foreground mb-2">Tuấn Anh</h3>
              <p className="text-muted-foreground mb-4" style={{ fontFamily: "var(--font-montserrat)" }}>
                Chú Rể
              </p>
              <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">
                Con trai của Ông Nguyễn Văn A <br />
                và Bà Trần Thị B
              </p>
            </div>
          </AnimatedSection>

          {/* Cô dâu */}
          <AnimatedSection animation="fade-left" delay={400}>
            <div className="text-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto mb-8">
                <div className="absolute inset-0 rounded-full border-2 border-primary/30" />
                <Image
                  src="/beautiful-vietnamese-bride-portrait-elegant-ao-dai.jpg"
                  alt="Thanh Huyền"
                  fill
                  className="rounded-full object-cover p-2"
                />
              </div>
              <h3 className="text-3xl md:text-4xl font-medium text-foreground mb-2">Thanh Huyền</h3>
              <p className="text-muted-foreground mb-4" style={{ fontFamily: "var(--font-montserrat)" }}>
                Cô Dâu
              </p>
              <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">
                Con gái của Ông Lê Văn C <br />
                và Bà Phạm Thị D
              </p>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection animation="zoom-in" delay={600}>
          <div className="flex justify-center mt-16">
            <Heart className="w-8 h-8 text-primary fill-primary" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
