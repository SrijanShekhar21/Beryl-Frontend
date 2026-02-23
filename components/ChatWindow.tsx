"use client"

import { useEffect, useRef } from "react"
import { ChatMessage } from "@/lib/types"
import MessageBubble from "./MessageBubble"

interface ChatWindowProps {
  messages: ChatMessage[]
}

export default function ChatWindow({ messages }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  // Auto scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  if (messages.length === 0) {
    return (
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        gap: "16px"
      }}>
        {/* Beryl gem logo */}
        <div style={{
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          background: "var(--accent-glow)",
          border: "1px solid var(--border-accent)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "28px",
          color: "var(--accent)",
          animation: "pulse-glow 3s ease infinite"
        }}>
          ◈
        </div>

        <div style={{ textAlign: "center" }}>
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: "32px",
            color: "var(--text-primary)",
            marginBottom: "8px",
            letterSpacing: "-0.02em"
          }}>
            Beryl
          </h1>
          <p style={{
            fontSize: "14px",
            color: "var(--text-secondary)",
            maxWidth: "340px",
            lineHeight: 1.6
          }}>
            Your smart decision engine. Ask me to find and compare any product — I'll research it and give you evidence-backed recommendations.
          </p>
        </div>

        {/* Example prompts */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          width: "100%",
          maxWidth: "400px",
          marginTop: "8px"
        }}>
          {[
            "Best smartphone under ₹30,000",
            "Top laptops for college students under ₹60,000",
            "Best wireless earbuds under ₹5,000"
          ].map(prompt => (
            <div
              key={prompt}
              style={{
                padding: "10px 16px",
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                fontSize: "13px",
                color: "var(--text-secondary)",
                cursor: "default"
              }}
            >
              {prompt}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div style={{
      flex: 1,
      overflowY: "auto",
      padding: "24px 20px 16px",
      display: "flex",
      flexDirection: "column"
    }}>
      {messages.map(message => (
        <MessageBubble key={message.id} message={message} />
      ))}
      <div ref={bottomRef} />
    </div>
  )
}
