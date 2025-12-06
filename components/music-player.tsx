"use client"

import { useState, useRef, useEffect } from "react"
import { Volume2, VolumeX, Music } from "lucide-react"

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [showPrompt, setShowPrompt] = useState(true)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleCanPlay = () => {
      setIsLoaded(true)
    }

    const handlePlay = () => {
      setIsPlaying(true)
      setShowPrompt(false)
    }

    const handlePause = () => {
      setIsPlaying(false)
    }

    audio.addEventListener("canplaythrough", handleCanPlay)
    audio.addEventListener("play", handlePlay)
    audio.addEventListener("pause", handlePause)

    return () => {
      audio.removeEventListener("canplaythrough", handleCanPlay)
      audio.removeEventListener("play", handlePlay)
      audio.removeEventListener("pause", handlePause)
    }
  }, [])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    try {
      if (isPlaying) {
        audio.pause()
      } else {
        await audio.play()
      }
    } catch (error) {
      // Ignore AbortError - this happens when play is interrupted
      console.log("[v0] Audio toggle error (can be ignored):", error)
    }
  }

  return (
    <>
      <audio ref={audioRef} loop preload="auto">
        <source
          src="https://ia800605.us.archive.org/8/items/BeautifulInWhite_201510/Beautiful%20In%20White.mp3"
          type="audio/mpeg"
        />
      </audio>

      {showPrompt && (
        <div
          className="fixed bottom-24 right-6 z-50 bg-card/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg animate-bounce cursor-pointer"
          onClick={toggleMusic}
        >
          <span className="text-sm text-foreground flex items-center gap-2">
            <Music className="w-4 h-4 text-primary" />
            Nhấn để bật nhạc
          </span>
        </div>
      )}

      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl"
        aria-label={isPlaying ? "Tắt nhạc" : "Bật nhạc"}
      >
        {isPlaying ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
        {isPlaying && (
          <span className="absolute inset-0 rounded-full border-2 border-primary-foreground/30 animate-ping" />
        )}
      </button>

      {/* Indicator nhạc đang phát */}
      {isPlaying && (
        <div className="fixed bottom-22 right-6 z-50 flex flex-col items-end gap-1">
          <div className="flex items-center gap-2 bg-card/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md">
            <Music className="w-3 h-3 text-primary" />
            <span className="text-xs text-foreground font-medium">Beautiful in White</span>
            <span className="text-xs text-muted-foreground">- Shane Filan</span>
          </div>
          <div className="flex items-end gap-0.5 h-5 px-3">
            {[0.4, 0.7, 0.5, 0.8, 0.6].map((height, i) => (
              <span
                key={i}
                className="w-1 bg-primary rounded-full"
                style={{
                  height: `${height * 100}%`,
                  animation: `musicBar 0.4s ease-in-out infinite`,
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </>
  )
}
