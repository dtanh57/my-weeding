"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Heart } from "lucide-react"
import { AnimatedSection } from "./animated-section"

const bankAccounts = [
  {
    name: "Tuấn Anh",
    bank: "Vietcombank",
    accountNumber: "1234567890",
    qrCode: "/qr-code-bank-transfer-vietcombank.jpg",
  },
  {
    name: "Thanh Huyền",
    bank: "Techcombank",
    accountNumber: "0987654321",
    qrCode: "/qr-code-bank-transfer-techcombank.jpg",
  },
]

export function GiftSection() {
  return (
    <section id="gift" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <p
              className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Hộp mừng cưới
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4">Gửi Lời Chúc & Mừng Cưới</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto" style={{ fontFamily: "var(--font-montserrat)" }}>
              Sự hiện diện của bạn là niềm vinh hạnh lớn nhất của chúng tôi. Nếu bạn muốn gửi quà mừng, xin vui lòng sử
              dụng thông tin bên dưới.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {bankAccounts.map((account, index) => (
            <AnimatedSection key={index} animation="fade-up" delay={index * 200}>
              <Card className="border-primary/20">
                <CardContent className="p-6 md:p-8 text-center">
                  <div className="relative w-40 h-40 mx-auto mb-6 bg-background rounded-lg overflow-hidden">
                    <Image
                      src={account.qrCode || "/placeholder.svg"}
                      alt={`QR Code ${account.name}`}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                  <h3 className="text-xl font-medium text-foreground mb-2">{account.name}</h3>
                  <p className="text-muted-foreground mb-1" style={{ fontFamily: "var(--font-montserrat)" }}>
                    {account.bank}
                  </p>
                  <p className="text-lg font-medium text-primary" style={{ fontFamily: "var(--font-montserrat)" }}>
                    {account.accountNumber}
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="zoom-in" delay={500}>
          <div className="flex justify-center mt-12">
            <Heart className="w-8 h-8 text-primary fill-primary" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
