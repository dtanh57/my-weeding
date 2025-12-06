"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  animation?:
    | "fade-up"
    | "fade-down"
    | "fade-left"
    | "fade-right"
    | "zoom-in"
    | "zoom-out"
    | "fade"
    | "slide-up"
    | "rotate-in"
    | "blur-in"
  delay?: number
  duration?: number
  stagger?: boolean
}

export function AnimatedSection({
  children,
  className = "",
  animation = "fade-up",
  delay = 0,
  duration = 700,
}: AnimatedSectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, delay)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [delay])

  const getAnimationClasses = () => {
    const baseClasses = `transition-all ease-out`
    const durationClass = `duration-${duration}`

    if (!isVisible) {
      switch (animation) {
        case "fade-up":
          return `${baseClasses} opacity-0 translate-y-16`
        case "fade-down":
          return `${baseClasses} opacity-0 -translate-y-16`
        case "fade-left":
          return `${baseClasses} opacity-0 -translate-x-16`
        case "fade-right":
          return `${baseClasses} opacity-0 translate-x-16`
        case "zoom-in":
          return `${baseClasses} opacity-0 scale-90`
        case "zoom-out":
          return `${baseClasses} opacity-0 scale-110`
        case "slide-up":
          return `${baseClasses} opacity-0 translate-y-24`
        case "rotate-in":
          return `${baseClasses} opacity-0 rotate-6 scale-95`
        case "blur-in":
          return `${baseClasses} opacity-0 blur-sm scale-95`
        case "fade":
          return `${baseClasses} opacity-0`
        default:
          return `${baseClasses} opacity-0 translate-y-16`
      }
    }

    return `${baseClasses} opacity-100 translate-y-0 translate-x-0 scale-100 rotate-0 blur-0`
  }

  return (
    <div ref={ref} className={`${getAnimationClasses()} ${className}`} style={{ transitionDuration: `${duration}ms` }}>
      {children}
    </div>
  )
}

interface AnimatedItemProps {
  children: ReactNode
  className?: string
  index?: number
  baseDelay?: number
}

export function AnimatedItem({ children, className = "", index = 0, baseDelay = 0 }: AnimatedItemProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(
            () => {
              setIsVisible(true)
            },
            baseDelay + index * 100,
          )
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px",
      },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [baseDelay, index])

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  )
}
