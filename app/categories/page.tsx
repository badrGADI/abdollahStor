import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ExperienceExcellenceSection } from "@/components/experience-excellence-section"
import { CategoriesGrid } from "@/components/categories-grid"
import { AboutValues } from "@/components/about-values"

export const metadata = {
  title: "Product Categories - AbdeolahStore",
  description:
    "Browse our wide range of product categories including makeup & beauty, kitchen tools, electronics, fitness equipment, and fashion accessories.",
  keywords: "product categories, makeup, kitchen tools, electronics, fitness, fashion, online shopping, AbdeolahStore",
}

export default function CategoriesPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <div className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">Product Categories</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover our carefully curated collection of high-quality products across various categories
              </p>
            </div>
            <CategoriesGrid />
          </div>
        </div>
      </main>
  <AboutValues />
  <ExperienceExcellenceSection />
  <Footer />
    </div>
  )
}
