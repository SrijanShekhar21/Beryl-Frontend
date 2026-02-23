"use client"

import { useState, useRef, KeyboardEvent } from "react"

interface ChatInputProps {
  onSend: (message: string) => void
  disabled: boolean
  placeholder?: string
}

export default function ChatInput({ onSend, disabled, placeholder }: ChatInputProps) {
  const [value, setValue] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue("")
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }

  return (
    <div style={{
      padding: "16px 20px 20px",
      borderTop: "1px solid var(--border)",
      background: "rgba(10, 15, 26, 0.9)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)"
    }}>
      <div style={{
        display: "flex",
        alignItems: "flex-end",
        gap: "10px",
        background: "var(--bg-input)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "10px 12px 10px 16px",
        transition: "border-color 0.2s ease",
      }}
        onFocusCapture={e => (e.currentTarget.style.borderColor = "var(--border-accent)")}
        onBlurCapture={e => (e.currentTarget.style.borderColor = "var(--border)")}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          disabled={disabled}
          placeholder={placeholder || "Ask Beryl anything..."}
          rows={1}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "var(--text-primary)",
            fontSize: "14px",
            lineHeight: "1.5",
            resize: "none",
            fontFamily: "var(--font-body)",
            maxHeight: "160px",
            overflowY: "auto",
            opacity: disabled ? 0.5 : 1,
          }}
        />

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={disabled || !value.trim()}
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "10px",
            border: "none",
            background: disabled || !value.trim()
              ? "rgba(255,255,255,0.05)"
              : "var(--accent)",
            color: disabled || !value.trim()
              ? "var(--text-muted)"
              : "#0a0f1a",
            fontSize: "14px",
            cursor: disabled || !value.trim() ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition: "all 0.2s ease",
            fontWeight: 700
          }}
        >
          ↑
        </button>
      </div>

      <p style={{
        textAlign: "center",
        fontSize: "11px",
        color: "var(--text-muted)",
        marginTop: "8px"
      }}>
        Press Enter to send · Shift+Enter for new line
      </p>
    </div>
  )
}
