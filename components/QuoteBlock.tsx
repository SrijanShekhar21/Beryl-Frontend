"use client"

import { Evidence } from "@/lib/types"

interface QuoteBlockProps {
  evidence: Evidence
}

export default function QuoteBlock({ evidence }: QuoteBlockProps) {
  const isYouTube = evidence.source_type === "youtube"

  return (
    <a
      href={evidence.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "block",
        textDecoration: "none",
        marginBottom: "8px",
        padding: "10px 12px",
        borderRadius: "8px",
        background: "rgba(0, 212, 170, 0.04)",
        border: "1px solid rgba(0, 212, 170, 0.12)",
        transition: "all 0.2s ease",
        cursor: "pointer"
      }}
      onMouseEnter={e => {
        const el = e.currentTarget
        el.style.background = "rgba(0, 212, 170, 0.08)"
        el.style.borderColor = "rgba(0, 212, 170, 0.25)"
      }}
      onMouseLeave={e => {
        const el = e.currentTarget
        el.style.background = "rgba(0, 212, 170, 0.04)"
        el.style.borderColor = "rgba(0, 212, 170, 0.12)"
      }}
    >
      {/* Quote text */}
      <p style={{
        fontSize: "12px",
        color: "var(--text-primary)",
        lineHeight: 1.5,
        fontStyle: "italic",
        marginBottom: "6px"
      }}>
        &ldquo;{evidence.quote}&rdquo;
      </p>

      {/* Source info */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "6px"
      }}>
        {/* Source type icon */}
        <span style={{ fontSize: "10px" }}>
          {isYouTube ? "▶" : "📄"}
        </span>

        <span style={{
          fontSize: "11px",
          color: "var(--accent)",
          fontWeight: 500,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          flex: 1
        }}>
          {evidence.source_name}
        </span>

        {/* Timestamp for YouTube */}
        {isYouTube && evidence.timestamp && (
          <span style={{
            fontSize: "10px",
            color: "var(--text-muted)",
            background: "rgba(255,255,255,0.06)",
            padding: "2px 6px",
            borderRadius: "4px",
            flexShrink: 0
          }}>
            {evidence.timestamp}
          </span>
        )}

        {/* External link arrow */}
        <span style={{
          fontSize: "10px",
          color: "var(--text-muted)",
          flexShrink: 0
        }}>
          ↗
        </span>
      </div>
    </a>
  )
}
