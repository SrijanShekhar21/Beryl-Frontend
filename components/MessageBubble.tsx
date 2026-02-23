import { ChatMessage } from "../lib/types";
import ProductCard from "./ProductCard";
import LoadingMessage from "./LoadingMessage";

interface MessageBubbleProps {
  message: ChatMessage;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  // --- USER MESSAGE ---
  if (message.role === "user") {
    return (
      <div
        className="fade-up"
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "16px",
        }}
      >
        <div
          style={{
            background: "var(--accent-glow)",
            border: "1px solid var(--border-accent)",
            borderRadius: "16px 4px 16px 16px",
            padding: "10px 16px",
            maxWidth: "420px",
          }}
        >
          <p
            style={{
              fontSize: "14px",
              color: "var(--text-primary)",
              lineHeight: 1.5,
            }}
          >
            {message.type !== "loading" && message.content}
          </p>
        </div>
      </div>
    );
  }

  // --- LOADING MESSAGE ---
  if (message.type === "loading") {
    return (
      <div style={{ marginBottom: "16px" }}>
        <LoadingMessage content={message.content} />
      </div>
    );
  }

  const Avatar = () => (
    <div
      style={{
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
        color: "var(--accent)",
      }}
    >
      ◈
    </div>
  );

  // --- BERYL TEXT MESSAGE ---
  if (message.type === "text") {
    return (
      <div
        className="fade-up"
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "10px",
          marginBottom: "16px",
          maxWidth: "580px",
        }}
      >
        <Avatar />
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "4px 16px 16px 16px",
            padding: "12px 16px",
            flex: 1,
          }}
        >
          <p
            style={{
              fontSize: "14px",
              color: "var(--text-primary)",
              lineHeight: 1.6,
              whiteSpace: "pre-wrap",
            }}
          >
            {message.content}
          </p>
        </div>
      </div>
    );
  }

  // --- BERYL PRODUCTS MESSAGE ---
  if (message.type === "products") {
    return (
      <div
        className="fade-up"
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "10px",
          marginBottom: "16px",
          width: "100%",
        }}
      >
        <Avatar />

        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Intro text bubble */}
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "4px 16px 16px 16px",
              padding: "12px 16px",
              marginBottom: "16px",
            }}
          >
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-primary)",
                lineHeight: 1.6,
              }}
            >
              {message.content}
            </p>
          </div>

          {/* Grid of product cards — 3 per row on wide screens */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))",
              gap: "12px",
              width: "100%",
            }}
          >
            {message.products.map((product, i) => (
              <ProductCard key={product.name} product={product} rank={i + 1} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
