"use client"

interface LoadingMessageProps {
  content: string
}

export default function LoadingMessage({ content }: LoadingMessageProps) {
  return (
    <div
      className="fade-up"
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "10px",
        maxWidth: "520px"
      }}
    >
      {/* Beryl avatar */}
      <div style={{
        width: "30px",
        height: "30px",
        borderRadius: "50%",
        background: "var(--accent-glow)",
        border: "1px solid var(--border-accent)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "12px",
        flexShrink: 0,
        animation: "pulse-glow 2s ease infinite"
      }}>
        ◈
      </div>

      {/* Progress bubble */}
      <div style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "4px 16px 16px 16px",
        padding: "12px 16px",
        flex: 1
      }}>
        {/* Spinning indicator */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "6px"
        }}>
          <div style={{
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            border: "2px solid var(--accent-glow-strong)",
            borderTopColor: "var(--accent)",
            animation: "spin 0.8s linear infinite",
            flexShrink: 0
          }} />
          <span style={{
            fontSize: "11px",
            color: "var(--accent)",
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.06em"
          }}>
            Beryl is researching
          </span>
        </div>

        {/* Current step text */}
        <p style={{
          fontSize: "13px",
          color: "var(--text-secondary)",
          lineHeight: 1.5
        }}>
          {content}
          <span style={{
            display: "inline-block",
            width: "2px",
            height: "13px",
            background: "var(--accent)",
            marginLeft: "3px",
            verticalAlign: "middle",
            animation: "blink 1s ease infinite"
          }} />
        </p>
      </div>
    </div>
  )
}
