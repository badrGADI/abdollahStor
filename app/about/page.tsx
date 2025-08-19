import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about-hero"
import { AboutStory } from "@/components/about-story"
import { AboutValues } from "@/components/about-values"
import { AboutTeam } from "@/components/about-team"

export const metadata = {
  title: "About Us - AbdeolahStore | Your Trusted E-commerce Partner",
  description:
    "Learn about AbdeolahStore's 5+ years of experience in providing quality products. Discover our mission, vision, and commitment to customer satisfaction in online shopping and e-commerce excellence.",
  keywords:
    "about AbdeolahStore, e-commerce experience, online shopping, quality products, customer satisfaction, trusted retailer, years of experience, mission, vision, commitment",
  openGraph: {
    title: "About AbdeolahStore - Your Trusted E-commerce Partner",
    description:
      "Discover AbdeolahStore's journey in providing quality products and exceptional customer service for over 5 years.",
    type: "website",
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <AboutHero />
        <AboutStory />
        <AboutValues />
        <AboutTeam />
      </main>
      <Footer />
    </div>
  )
}
