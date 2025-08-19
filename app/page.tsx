import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { WhyChooseUs } from "@/components/why-choose-us"
import { HomeProductsSection } from "@/components/home-products-section"
import { ExperienceExcellenceSection } from "@/components/experience-excellence-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
  <ServicesSection />
  <HomeProductsSection />
  <WhyChooseUs />
  <ExperienceExcellenceSection />
      </main>
      <Footer />
    </div>
  )
}
