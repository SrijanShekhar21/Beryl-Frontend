import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Beryl — Smart Decision Engine",
  description: "AI-powered product research and comparison",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="bg-mesh" />
        {children}
      </body>
    </html>
  )
}
