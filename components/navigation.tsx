"use client"

import { useState, useEffect } from "react"
import { Heart } from "lucide-react"

const navItems = [
  { href: "#couple", label: "Cô Dâu & Chú Rể" },
  { href: "#timeline", label: "Câu Chuyện" },
  { href: "#venue", label: "Địa Điểm" },
  { href: "#gallery", label: "Album" },
  { href: "#gift", label: "Mừng Cưới" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-card/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-2 text-primary">
            <Heart className="w-5 h-5 fill-primary" />
            <span className="font-semibold text-lg">TA & H</span>
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}
