import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BlogHero } from "@/components/blog-hero"
import { BlogGrid } from "@/components/blog-grid"
import { BlogCategories } from "@/components/blog-categories"

export const metadata = {
  title: "Blog - AbdeolahStore | Expert Tips on Beauty, Kitchen, & E-commerce",
  description:
    "Discover expert tips and insights on makeup and beauty, kitchen tools and cooking, e-commerce trends, and product reviews. Stay updated with the latest from AbdeolahStore's blog.",
  keywords:
    "beauty tips, makeup tutorials, kitchen tools guide, cooking tips, e-commerce trends, product reviews, online shopping tips, AbdeolahStore blog",
  openGraph: {
    title: "AbdeolahStore Blog - Expert Tips & Insights",
    description: "Expert tips on beauty, kitchen tools, e-commerce trends, and product reviews from AbdeolahStore.",
    type: "website",
  },
}

export default function BlogsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <BlogHero />
        <BlogCategories />
        <BlogGrid />
      </main>
      <Footer />
    </div>
  )
}
