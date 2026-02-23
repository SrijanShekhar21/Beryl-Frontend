"use client"

import { useEffect, useRef, useState } from "react"

interface FeatureBarProps {
  feature: string    // snake_case key e.g. "sound_quality", "battery_life"
  score: number
  summary: string
}

// Emoji mapping for common feature keywords — fully extensible
// If no match found, falls back to a generic dot
const FEATURE_EMOJIS: Record<string, string> = {
  camera: "📷",
  photo: "📷",
  image: "🖼️",
  video: "🎥",
  battery: "🔋",
  charging: "⚡",
  endurance: "🔋",
  display: "🖥️",
  screen: "🖥️",
  performance: "⚡",
  speed: "🚀",
  processor: "💻",
  gaming: "🎮",
  sound: "🎵",
  audio: "🎵",
  bass: "🎸",
  noise: "🎧",
  comfort: "😌",
  fit: "👂",
  design: "✨",
  build: "🔧",
  value: "💰",
  price: "💰",
  worth: "💰",
  smart: "📱",
  feature: "⭐",
  quality: "⭐",
  connectivity: "📶",
  bluetooth: "📶",
  waterproof: "💧",
  durability: "🛡️",
  portability: "🎒",
  weight: "⚖️",
  tracking: "📊",
  fitness: "💪",
  health: "❤️",
}

// Color palette — cycles through these for dynamic features
const COLOR_PALETTE = [
  "#60a5fa",   // blue
  "#34d399",   // green
  "#a78bfa",   // purple
  "#fb923c",   // orange
  "#f472b6",   // pink
  "#38bdf8",   // sky
  "#facc15",   // yellow
  "#4ade80",   // lime
]

// Cache color assignments so same feature always gets same color
const featureColorCache: Record<string, string> = {}
let colorIndex = 0

function getFeatureColor(feature: string): string {
  if (!featureColorCache[feature]) {
    featureColorCache[feature] = COLOR_PALETTE[colorIndex % COLOR_PALETTE.length]
    colorIndex++
  }
  return featureColorCache[feature]
}

function getFeatureEmoji(feature: string): string {
  const lower = feature.toLowerCase()
  for (const [keyword, emoji] of Object.entries(FEATURE_EMOJIS)) {
    if (lower.includes(keyword)) return emoji
  }
  return "◦"
}

function getFeatureLabel(feature: string): string {
  return feature.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())
}

export default function FeatureBar({ feature, score, summary }: FeatureBarProps) {
  const color = getFeatureColor(feature)
  const emoji = getFeatureEmoji(feature)
  const label = getFeatureLabel(feature)

  const [animated, setAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ marginBottom: "10px" }}>
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "center", marginBottom: "5px"
      }}>
        <span style={{
          fontSize: "12px", color: "var(--text-secondary)",
          display: "flex", alignItems: "center", gap: "5px"
        }}>
          <span>{emoji}</span>
          <span>{label}</span>
        </span>
        <span style={{ fontSize: "13px", fontWeight: 600, color }}>
          {score.toFixed(1)}
        </span>
      </div>

      {/* Track */}
      <div style={{
        height: "4px", borderRadius: "2px",
        background: "rgba(255,255,255,0.06)", overflow: "hidden"
      }}>
        {/* Fill */}
        <div style={{
          height: "100%", borderRadius: "2px",
          background: color,
          width: animated ? `${(score / 10) * 100}%` : "0%",
          transition: "width 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
          boxShadow: `0 0 8px ${color}60`
        }} />
      </div>

      <p style={{
        fontSize: "11px", color: "var(--text-muted)",
        marginTop: "3px", lineHeight: 1.4
      }}>
        {summary}
      </p>
    </div>
  )
}
