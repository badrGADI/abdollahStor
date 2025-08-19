import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "AbdeolahStore - Quality Products for Every Need",
  description:
    "Discover high-quality makeup, kitchen tools, electronics, and more at AbdeolahStore. Your trusted online shopping destination for premium products at affordable prices.",
  keywords: "online shopping, makeup, kitchen tools, electronics, quality products, e-commerce, AbdeolahStore",
  authors: [{ name: "AbdeolahStore" }],
  creator: "AbdeolahStore",
  publisher: "AbdeolahStore",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://abdeolahstore.com",
    title: "AbdeolahStore - Quality Products for Every Need",
    description: "Discover high-quality makeup, kitchen tools, electronics, and more at AbdeolahStore.",
    siteName: "AbdeolahStore",
  },
  twitter: {
    card: "summary_large_image",
    title: "AbdeolahStore - Quality Products for Every Need",
    description: "Discover high-quality makeup, kitchen tools, electronics, and more at AbdeolahStore.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
