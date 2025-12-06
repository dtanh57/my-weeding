"use client"

import { Heart } from "lucide-react"
import { AnimatedSection } from "./animated-section"

const timelineEvents = [
  {
    date: "Tháng 3, 2020",
    title: "Lần Đầu Gặp Gỡ",
    description:
      "Chúng tôi gặp nhau lần đầu tiên trong một buổi họp nhóm bạn chung. Ánh mắt đầu tiên đã để lại ấn tượng sâu đậm.",
  },
  {
    date: "Tháng 7, 2020",
    title: "Hẹn Hò Đầu Tiên",
    description:
      "Buổi hẹn hò đầu tiên tại một quán cà phê nhỏ, nơi chúng tôi trò chuyện suốt nhiều giờ và phát hiện ra có rất nhiều điểm chung.",
  },
  {
    date: "Tháng 12, 2021",
    title: "Chính Thức Yêu Nhau",
    description: "Sau thời gian tìm hiểu, chúng tôi chính thức bên nhau và bắt đầu hành trình tình yêu đầy ngọt ngào.",
  },
  {
    date: "Tháng 6, 2024",
    title: "Cầu Hôn",
    description: "Anh đã cầu hôn em trong một chuyến du lịch Đà Lạt lãng mạn, và em đã đồng ý!",
  },
  {
    date: "Tháng 12, 2025",
    title: "Về Chung Một Nhà",
    description: "Chúng tôi sẽ chính thức trở thành vợ chồng và bắt đầu cuộc sống mới bên nhau.",
  },
]

export function TimelineSection() {
  return (
    <section id="timeline" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <p
              className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Hành trình của chúng tôi
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-foreground">Câu Chuyện Tình Yêu</h2>
          </div>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-primary/30 transform md:-translate-x-1/2" />

            {timelineEvents.map((event, index) => (
              <AnimatedSection key={index} animation={index % 2 === 0 ? "fade-right" : "fade-left"} delay={index * 150}>
                <div
                  className={`relative flex items-start mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full transform -translate-x-1/2 mt-2 z-10" />

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="text-sm text-primary font-medium" style={{ fontFamily: "var(--font-montserrat)" }}>
                      {event.date}
                    </span>
                    <h3 className="text-xl md:text-2xl font-medium text-foreground mt-1 mb-2">{event.title}</h3>
                    <p
                      className="text-muted-foreground leading-relaxed"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {event.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        <AnimatedSection animation="zoom-in" delay={800}>
          <div className="flex justify-center mt-8">
            <Heart className="w-8 h-8 text-primary fill-primary" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
