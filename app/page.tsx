// "use client"

// import { useState, useCallback } from "react"
// import { v4 as uuidv4 } from "uuid"
// import { ChatMessage, Product } from "@/lib/types"
// import { searchStream, sendFollowup, deleteSession } from "@/lib/api"
// import ChatWindow from "@/components/ChatWindow"
// import ChatInput from "@/components/ChatInput"

// export default function Home() {
//   const [messages, setMessages] = useState<ChatMessage[]>([])
//   const [sessionId, setSessionId] = useState<string | null>(null)
//   const [isLoading, setIsLoading] = useState(false)

//   const updateMessage = useCallback((id: string, updates: Partial<ChatMessage>) => {
//     setMessages(prev => prev.map(msg => msg.id === id ? { ...msg, ...updates } : msg))
//   }, [])

//   const handleSend = async (userInput: string) => {
//     if (isLoading) return

//     setMessages(prev => [...prev, {
//       id: uuidv4(), role: "user", type: "text",
//       content: userInput, timestamp: new Date()
//     }])

//     if (!sessionId) {
//       await handleSearch(userInput)
//     } else {
//       await handleFollowup(userInput)
//     }
//   }

//   // =========================
//   // FIRST SEARCH
//   // =========================
//   const handleSearch = async (query: string) => {
//     setIsLoading(true)

//     if (sessionId) {
//       await deleteSession(sessionId)
//       setSessionId(null)
//     }

//     const loadingId = uuidv4()
//     setMessages(prev => [...prev, {
//       id: loadingId, role: "beryl", type: "loading",
//       content: "Starting research...", timestamp: new Date()
//     }])

//     try {
//       await searchStream(query, {
//         onProgress: (message) => updateMessage(loadingId, { content: message }),
//         onProductsFound: (message) => updateMessage(loadingId, { content: message }),
//         onAnalyzing: (message) => updateMessage(loadingId, { content: message }),
//         onDone: (data) => {
//           setSessionId(data.session_id)
//           const introText = `Here are the top ${data.products.length} options for "${query}", ranked by overall score. Click any feature bar to see exact reviewer quotes.`
//           setMessages(prev => prev.map(msg =>
//             msg.id === loadingId
//               ? {
//                   id: loadingId, role: "beryl" as const, type: "products" as const,
//                   content: introText, products: data.products as Product[],
//                   timestamp: new Date()
//                 }
//               : msg
//           ))
//         },
//         onError: (message) => {
//           updateMessage(loadingId, {
//             type: "text" as const,
//             content: `Sorry, something went wrong: ${message}`
//           })
//         }
//       })
//     } catch {
//       updateMessage(loadingId, {
//         type: "text" as const,
//         content: "Failed to connect to Beryl's research engine. Make sure the backend is running on port 8000."
//       })
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // =========================
//   // FOLLOW-UP
//   // =========================
//   const handleFollowup = async (query: string) => {
//     if (!sessionId) return
//     setIsLoading(true)

//     const loadingId = uuidv4()
//     setMessages(prev => [...prev, {
//       id: loadingId, role: "beryl", type: "loading",
//       content: "Analyzing your question...", timestamp: new Date()
//     }])

//     try {
//       const response = await sendFollowup(sessionId, query)

//       if (response.response_type === "products" && response.products) {
//         // Render product cards sorted by relevant feature
//         setMessages(prev => prev.map(msg =>
//           msg.id === loadingId
//             ? {
//                 id: loadingId,
//                 role: "beryl" as const,
//                 type: "products" as const,
//                 content: response.intro || `Here are the results for "${query}".`,
//                 products: response.products as Product[],
//                 timestamp: new Date()
//               }
//             : msg
//         ))
//       } else {
//         // Render plain text answer
//         setMessages(prev => prev.map(msg =>
//           msg.id === loadingId
//             ? {
//                 id: loadingId,
//                 role: "beryl" as const,
//                 type: "text" as const,
//                 content: response.answer || "I couldn't find a specific answer for that.",
//                 timestamp: new Date()
//               }
//             : msg
//         ))
//       }
//     } catch {
//       updateMessage(loadingId, {
//         type: "text" as const,
//         content: "Sorry, I couldn't process that. Please try again."
//       })
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   const handleNewSearch = () => {
//     if (sessionId) deleteSession(sessionId)
//     setSessionId(null)
//     setMessages([])
//   }

//   return (
//     <main style={{
//       position: "relative", zIndex: 1,
//       height: "100vh", display: "flex", flexDirection: "column",
//     }}>
//       {/* Header */}
//       <div style={{
//         padding: "16px 20px", borderBottom: "1px solid var(--border)",
//         display: "flex", alignItems: "center", justifyContent: "space-between",
//         background: "rgba(10,15,26,0.8)", backdropFilter: "blur(12px)"
//       }}>
//         <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//           <span style={{ fontSize: "18px", color: "var(--accent)" }}>◈</span>
//           <span style={{
//             fontFamily: "var(--font-display)", fontSize: "20px",
//             color: "var(--text-primary)", letterSpacing: "-0.01em"
//           }}>
//             Beryl
//           </span>
//           <span style={{
//             fontSize: "11px", color: "var(--text-muted)",
//             background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)",
//             borderRadius: "6px", padding: "2px 8px"
//           }}>
//             Smart Decision Engine
//           </span>
//         </div>

//         {sessionId && (
//           <button
//             onClick={handleNewSearch}
//             style={{
//               fontSize: "12px", color: "var(--text-muted)",
//               background: "transparent", border: "1px solid var(--border)",
//               borderRadius: "8px", padding: "5px 12px", cursor: "pointer",
//               transition: "all 0.2s ease"
//             }}
//             onMouseEnter={e => {
//               e.currentTarget.style.borderColor = "var(--border-accent)"
//               e.currentTarget.style.color = "var(--accent)"
//             }}
//             onMouseLeave={e => {
//               e.currentTarget.style.borderColor = "var(--border)"
//               e.currentTarget.style.color = "var(--text-muted)"
//             }}
//           >
//             + New Search
//           </button>
//         )}
//       </div>

//       {/* Chat */}
//       <ChatWindow messages={messages} />

//       {/* Input */}
//       <ChatInput
//         onSend={handleSend}
//         disabled={isLoading}
//         placeholder={
//           sessionId
//             ? "Ask a follow-up e.g. 'which is best for camera?' or 'best battery life?'"
//             : "What would you like to research? e.g. best phone under ₹30,000"
//         }
//       />
//     </main>
//   )
// }

"use client"

import { useState } from "react"
import { v4 as uuidv4 } from "uuid"
import { ChatMessage, Product } from "@/lib/types"
import { searchStream, sendFollowup, deleteSession } from "@/lib/api"
import ChatWindow from "@/components/ChatWindow"
import ChatInput from "@/components/ChatInput"

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Replaces a message by id with a completely new message object
  // This is type-safe because we pass a full ChatMessage, not a partial
  const replaceMessage = (id: string, newMessage: ChatMessage) => {
    setMessages(prev => prev.map(msg => msg.id === id ? newMessage : msg))
  }

  // Only updates content of a loading message — no type confusion
  const updateLoadingContent = (id: string, content: string) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === id && msg.type === "loading") {
        return { id: msg.id, role: msg.role, type: "loading" as const, content, timestamp: msg.timestamp }
      }
      return msg
    }))
  }

  const handleSend = async (userInput: string) => {
    if (isLoading) return

    const userMessage: ChatMessage = {
      id: uuidv4(),
      role: "user",
      type: "text",
      content: userInput,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])

    if (!sessionId) {
      await handleSearch(userInput)
    } else {
      await handleFollowup(userInput)
    }
  }

  // =========================
  // FIRST SEARCH
  // =========================
  const handleSearch = async (query: string) => {
    setIsLoading(true)

    if (sessionId) {
      await deleteSession(sessionId)
      setSessionId(null)
    }

    const loadingId = uuidv4()

    const loadingMessage: ChatMessage = {
      id: loadingId,
      role: "beryl",
      type: "loading",
      content: "Starting research...",
      timestamp: new Date()
    }
    setMessages(prev => [...prev, loadingMessage])

    try {
      await searchStream(query, {
        onProgress:      (msg) => updateLoadingContent(loadingId, msg),
        onProductsFound: (msg) => updateLoadingContent(loadingId, msg),
        onAnalyzing:     (msg) => updateLoadingContent(loadingId, msg),

        onDone: (data) => {
          setSessionId(data.session_id)

          const productsMessage: ChatMessage = {
            id: loadingId,
            role: "beryl",
            type: "products",
            content: `Here are the top ${data.products.length} options for "${query}", ranked by overall score. Click any feature bar to see exact reviewer quotes.`,
            products: data.products as Product[],
            timestamp: new Date()
          }
          replaceMessage(loadingId, productsMessage)
        },

        onError: (msg) => {
          const errorMessage: ChatMessage = {
            id: loadingId,
            role: "beryl",
            type: "text",
            content: `Sorry, something went wrong: ${msg}`,
            timestamp: new Date()
          }
          replaceMessage(loadingId, errorMessage)
        }
      })
    } catch {
      const errorMessage: ChatMessage = {
        id: loadingId,
        role: "beryl",
        type: "text",
        content: "Failed to connect to Beryl's research engine. Make sure the backend is running.",
        timestamp: new Date()
      }
      replaceMessage(loadingId, errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  // =========================
  // FOLLOW-UP
  // =========================
  const handleFollowup = async (query: string) => {
    if (!sessionId) return
    setIsLoading(true)

    const loadingId = uuidv4()

    const loadingMessage: ChatMessage = {
      id: loadingId,
      role: "beryl",
      type: "loading",
      content: "Analyzing your question...",
      timestamp: new Date()
    }
    setMessages(prev => [...prev, loadingMessage])

    try {
      const response = await sendFollowup(sessionId, query)

      if (response.response_type === "products" && response.products) {
        const productsMessage: ChatMessage = {
          id: loadingId,
          role: "beryl",
          type: "products",
          content: response.intro || `Here are the results for "${query}".`,
          products: response.products as Product[],
          timestamp: new Date()
        }
        replaceMessage(loadingId, productsMessage)
      } else {
        const textMessage: ChatMessage = {
          id: loadingId,
          role: "beryl",
          type: "text",
          content: response.answer || "I couldn't find a specific answer for that.",
          timestamp: new Date()
        }
        replaceMessage(loadingId, textMessage)
      }
    } catch {
      const errorMessage: ChatMessage = {
        id: loadingId,
        role: "beryl",
        type: "text",
        content: "Sorry, I couldn't process that. Please try again.",
        timestamp: new Date()
      }
      replaceMessage(loadingId, errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleNewSearch = () => {
    if (sessionId) deleteSession(sessionId)
    setSessionId(null)
    setMessages([])
  }

  return (
    <main style={{
      position: "relative", zIndex: 1,
      height: "100vh", display: "flex", flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        padding: "16px 20px", borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "rgba(10,15,26,0.8)", backdropFilter: "blur(12px)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "18px", color: "var(--accent)" }}>◈</span>
          <span style={{
            fontFamily: "var(--font-display)", fontSize: "20px",
            color: "var(--text-primary)", letterSpacing: "-0.01em"
          }}>
            Beryl
          </span>
          <span style={{
            fontSize: "11px", color: "var(--text-muted)",
            background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)",
            borderRadius: "6px", padding: "2px 8px"
          }}>
            Smart Decision Engine
          </span>
        </div>

        {sessionId && (
          <button
            onClick={handleNewSearch}
            style={{
              fontSize: "12px", color: "var(--text-muted)",
              background: "transparent", border: "1px solid var(--border)",
              borderRadius: "8px", padding: "5px 12px", cursor: "pointer",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "var(--border-accent)"
              e.currentTarget.style.color = "var(--accent)"
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "var(--border)"
              e.currentTarget.style.color = "var(--text-muted)"
            }}
          >
            + New Search
          </button>
        )}
      </div>

      {/* Chat */}
      <ChatWindow messages={messages} />

      {/* Input */}
      <ChatInput
        onSend={handleSend}
        disabled={isLoading}
        placeholder={
          sessionId
            ? "Ask a follow-up e.g. 'which is best for camera?' or 'best battery life?'"
            : "What would you like to research? e.g. best phone under ₹30,000"
        }
      />
    </main>
  )
}