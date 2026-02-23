export interface Evidence {
  quote: string
  source_name: string
  source_type: "youtube" | "article"
  url: string
  timestamp: string | null
}

export interface FeatureScore {
  score: number
  summary: string
  evidence: Evidence[]
}

export interface Product {
  name: string
  price: number | null
  overall_score: number | null
  verdict: string | null
  features: {
    camera?: FeatureScore
    battery?: FeatureScore
    display?: FeatureScore
    performance?: FeatureScore
    value_for_money?: FeatureScore
  }
}

// =========================
// API RESPONSE TYPES
// =========================

export interface SSEDoneEvent {
  session_id: string
  query: string
  products: Product[]
}

export interface SSEErrorEvent {
  message: string
}

export interface FollowupResponse {
  session_id: string
  query: string
  response_type: "products" | "text"  // determines how frontend renders
  answer?: string                      // for text responses
  products?: Product[]                 // for product responses
  intro?: string                       // shown above product cards
}

// =========================
// CHAT MESSAGE TYPES
// =========================

export type MessageRole = "user" | "beryl"

export interface BaseMessage {
  id: string
  role: MessageRole
  timestamp: Date
}

export interface TextMessage extends BaseMessage {
  type: "text"
  content: string
}

export interface ProductsMessage extends BaseMessage {
  type: "products"
  content: string       // intro text
  products: Product[]
}

export interface LoadingMessage extends BaseMessage {
  type: "loading"
  content: string
}

export type ChatMessage = TextMessage | ProductsMessage | LoadingMessage
