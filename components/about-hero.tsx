import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Users, ShoppingBag } from "lucide-react"
import Link from "next/link"

export function AboutHero() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-background via-card to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight">
                About <span className="text-primary">AbdeolahStore</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Your trusted partner in quality products and exceptional e-commerce experience for over 5 years.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-heading font-bold text-primary">5+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <div className="text-2xl font-heading font-bold text-accent">10K+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-heading font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Quality Products</div>
              </div>
            </div>

            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/categories">
                Explore Our Products <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 p-8">
              <img
                src="/placeholder.svg?height=600&width=600"
                alt="AbdeolahStore team - dedicated professionals committed to quality and customer satisfaction"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
