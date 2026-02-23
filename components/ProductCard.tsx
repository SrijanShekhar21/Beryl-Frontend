import { useState } from "react"
import { Product } from "../lib/types"
import FeatureBar from "./FeatureBar"
import QuoteBlock from "./QuoteBlock"

interface ProductCardProps {
  product: Product
  rank: number
}

export default function ProductCard({ product, rank }: ProductCardProps) {
  const [activeFeature, setActiveFeature] = useState<string | null>(null)
  const featureKeys = Object.keys(product.features)
  const activeEvidence = activeFeature
    ? product.features[activeFeature as keyof typeof product.features]?.evidence || []
    : []

  return (
    <div
      className="fade-up"
      style={{
        animationDelay: `${rank * 0.08}s`,
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        overflow: "hidden",
        transition: "border-color 0.2s ease, transform 0.2s ease",
        display: "flex",
        flexDirection: "column"
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "var(--border-accent)"
        e.currentTarget.style.transform = "translateY(-2px)"
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "var(--border)"
        e.currentTarget.style.transform = "translateY(0)"
      }}
    >
      {/* Header */}
      <div style={{ padding: "16px 18px 14px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>

          {/* Rank + Name */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{
              fontSize: "11px", fontWeight: 700,
              color: rank === 1 ? "var(--accent)" : "var(--text-muted)",
              background: rank === 1 ? "var(--accent-glow)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${rank === 1 ? "var(--border-accent)" : "var(--border)"}`,
              borderRadius: "6px", padding: "3px 8px", flexShrink: 0
            }}>
              #{rank}
            </span>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.2 }}>
                {product.name}
              </h3>
              {product.price && (
                <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
              )}
            </div>
          </div>

          {/* Overall score */}
          {product.overall_score && (
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{
                fontSize: "22px", fontWeight: 700,
                color: "var(--accent)", lineHeight: 1,
                fontFamily: "var(--font-display)"
              }}>
                {product.overall_score.toFixed(1)}
              </div>
              <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>/ 10</div>
            </div>
          )}
        </div>

        {/* Verdict */}
        {product.verdict && (
          <p style={{
            fontSize: "12px", color: "var(--text-secondary)",
            marginTop: "8px", lineHeight: 1.5, fontStyle: "italic"
          }}>
            {product.verdict}
          </p>
        )}
      </div>

      {/* Feature bars */}
      <div style={{ padding: "0 18px 8px", flex: 1 }}>
        {featureKeys.map(key => {
          const fs = product.features[key as keyof typeof product.features]
          if (!fs) return null
          return (
            <div
              key={key}
              onClick={() => setActiveFeature(activeFeature === key ? null : key)}
              style={{ cursor: "pointer" }}
            >
              <FeatureBar feature={key} score={fs.score} summary={fs.summary} />
            </div>
          )
        })}
      </div>

      {/* Evidence panel — shown when feature is clicked */}
      {activeFeature && activeEvidence.length > 0 && (
        <div style={{
          padding: "12px 18px",
          borderTop: "1px solid var(--border)",
          background: "rgba(0,0,0,0.15)"
        }}>
          <p style={{
            fontSize: "11px", color: "var(--text-muted)",
            marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em"
          }}>
            What reviewers said
          </p>
          {activeEvidence.map((e, i) => <QuoteBlock key={i} evidence={e} />)}
        </div>
      )}

      {/* Footer hint */}
      <div style={{
        padding: "10px", background: "rgba(255,255,255,0.02)",
        borderTop: "1px solid var(--border)", color: "var(--text-muted)",
        fontSize: "11px", display: "flex", alignItems: "center",
        justifyContent: "center", gap: "4px"
      }}>
        {activeFeature
          ? <span style={{ color: "var(--accent)" }}>▲ Showing quotes · click again to hide</span>
          : <span>Click any feature to see reviewer quotes</span>
        }
      </div>
    </div>
  )
}