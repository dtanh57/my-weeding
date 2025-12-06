"use client"

import { MapPin, Clock, Calendar, Home } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { AnimatedSection } from "./animated-section"

const venues = [
  {
    side: "Nhà Trai",
    home: {
      title: "Tư Gia Nhà Trai",
      address: "[Địa chỉ nhà chú rể - vui lòng cập nhật]",
    },
    event: {
      title: "Lễ Thành Hôn",
      date: "29/12/2025",
      lunarDate: "09/11 Ất Tỵ",
      time: "10:30 Sáng",
      address: "[Địa điểm tổ chức nhà trai - vui lòng cập nhật]",
      mapUrl: "https://maps.google.com",
    },
  },
  {
    side: "Nhà Gái",
    home: {
      title: "Tư Gia Nhà Gái",
      address: "[Địa chỉ nhà cô dâu - vui lòng cập nhật]",
    },
    event: {
      title: "Lễ Vu Quy",
      date: "29/12/2025",
      lunarDate: "09/11 Ất Tỵ",
      time: "10:30 Sáng",
      address: "[Địa điểm tổ chức nhà gái - vui lòng cập nhật]",
      mapUrl: "https://maps.google.com",
    },
  },
]

export function VenueSection() {
  return (
    <section id="venue" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <p
              className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Thông tin lễ cưới
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-foreground">Địa Điểm Tổ Chức</h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {venues.map((venue, index) => (
            <AnimatedSection key={index} animation={index === 0 ? "fade-right" : "fade-left"} delay={index * 200}>
              <Card className="overflow-hidden border-primary/20 h-full">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/vietnamese-wedding-venue-decorated-elegant.jpg')`,
                  }}
                />
                <CardContent className="p-6 md:p-8">
                  <span
                    className="text-sm text-primary font-medium tracking-wider uppercase"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {venue.side}
                  </span>

                  {/* Địa chỉ nhà riêng */}
                  <div className="mt-4 p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Home className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-foreground text-sm">{venue.home.title}</p>
                        <p
                          className="text-muted-foreground text-sm mt-1"
                          style={{ fontFamily: "var(--font-montserrat)" }}
                        >
                          {venue.home.address}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Địa điểm tổ chức */}
                  <div className="mt-6">
                    <h3 className="text-2xl md:text-3xl font-medium text-foreground mb-4">{venue.event.title}</h3>

                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-primary mt-0.5" />
                        <div>
                          <span
                            className="text-foreground font-medium"
                            style={{ fontFamily: "var(--font-montserrat)" }}
                          >
                            {venue.event.date}
                          </span>
                          <span
                            className="text-muted-foreground text-sm ml-2"
                            style={{ fontFamily: "var(--font-montserrat)" }}
                          >
                            ({venue.event.lunarDate})
                          </span>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-primary mt-0.5" />
                        <span className="text-muted-foreground" style={{ fontFamily: "var(--font-montserrat)" }}>
                          {venue.event.time}
                        </span>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground" style={{ fontFamily: "var(--font-montserrat)" }}>
                          {venue.event.address}
                        </span>
                      </div>
                    </div>

                    <a
                      href={venue.event.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-6 text-primary hover:text-primary/80 transition-colors"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      <span className="text-sm font-medium">Xem bản đồ địa điểm</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
