"use client"

import { useEffect, useState } from "react"
import { Heart } from "lucide-react"

interface FloatingHeart {
  id: number
  left: number
  animationDuration: number
  size: number
  delay: number
  opacity: number
}

export function FloatingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([])

  useEffect(() => {
    const newHearts: FloatingHeart[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDuration: 8 + Math.random() * 12,
      size: 12 + Math.random() * 24,
      delay: Math.random() * 10,
      opacity: 0.15 + Math.random() * 0.25, // Tăng opacity để dễ thấy hơn
    }))
    setHearts(newHearts)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[5]">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute"
          style={{
            left: `${heart.left}%`,
            bottom: `-${heart.size}px`,
            animation: `floatUp ${heart.animationDuration}s ease-in-out infinite`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          <Heart
            className="text-primary drop-shadow-sm"
            style={{
              width: heart.size,
              height: heart.size,
              opacity: heart.opacity,
            }}
            fill="currentColor"
          />
        </div>
      ))}
    </div>
  )
}
