import { Button } from "@/components/ui/button"
import { Palette, ChefHat, TrendingUp, Star, Lightbulb, ShoppingCart } from "lucide-react"

const categories = [
  {
    id: "all",
    name: "All Posts",
    icon: Star,
    count: 24,
  },
  {
    id: "beauty",
    name: "Beauty & Makeup",
    icon: Palette,
    count: 8,
  },
  {
    id: "kitchen",
    name: "Kitchen & Cooking",
    icon: ChefHat,
    count: 6,
  },
  {
    id: "ecommerce",
    name: "E-commerce Tips",
    icon: TrendingUp,
    count: 5,
  },
  {
    id: "reviews",
    name: "Product Reviews",
    icon: ShoppingCart,
    count: 3,
  },
  {
    id: "lifestyle",
    name: "Lifestyle Tips",
    icon: Lightbulb,
    count: 2,
  },
]

export function BlogCategories() {
  return (
    <section className="py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-8">
          <h2 className="text-2xl font-heading font-bold text-foreground">Browse by Category</h2>
          <p className="text-muted-foreground">Find articles that interest you most</p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={category.id === "all" ? "default" : "outline"}
              className="flex items-center space-x-2 bg-transparent"
            >
              <category.icon className="h-4 w-4" />
              <span>{category.name}</span>
              <span className="text-xs bg-muted px-2 py-1 rounded-full">{category.count}</span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
