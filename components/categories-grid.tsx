import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Palette, ChefHat, Smartphone, Dumbbell, Shirt, Package, ArrowRight } from "lucide-react"

const categories = [
  {
    id: "makeup",
    title: "Makeup & Beauty",
    description: "Premium cosmetics, skincare, and beauty tools from trusted brands",
    icon: Palette,
    image: "/placeholder.svg?height=300&width=400",
    productCount: "150+ Products",
    color: "from-pink-500/10 to-purple-500/10",
  },
  {
    id: "kitchen",
    title: "Kitchen Tools & Home",
    description: "Innovative kitchen gadgets and home essentials for modern living",
    icon: ChefHat,
    image: "/placeholder.svg?height=300&width=400",
    productCount: "200+ Products",
    color: "from-orange-500/10 to-red-500/10",
  },
  {
    id: "electronics",
    title: "Electronics & Accessories",
    description: "Latest tech gadgets, accessories, and electronic devices",
    icon: Smartphone,
    image: "/placeholder.svg?height=300&width=400",
    productCount: "120+ Products",
    color: "from-blue-500/10 to-cyan-500/10",
  },
  {
    id: "fitness",
    title: "Fitness & Health",
    description: "Quality fitness equipment and health products for wellness",
    icon: Dumbbell,
    image: "/placeholder.svg?height=300&width=400",
    productCount: "80+ Products",
    color: "from-green-500/10 to-emerald-500/10",
  },
  {
    id: "fashion",
    title: "Fashion & Accessories",
    description: "Trendy clothing, accessories, and fashion items",
    icon: Shirt,
    image: "/placeholder.svg?height=300&width=400",
    productCount: "300+ Products",
    color: "from-purple-500/10 to-indigo-500/10",
  },
  {
    id: "others",
    title: "Others",
    description: "Discover more amazing products across various categories",
    icon: Package,
    image: "/placeholder.svg?height=300&width=400",
    productCount: "100+ Products",
    color: "from-gray-500/10 to-slate-500/10",
  },
]

export function CategoriesGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {categories.map((category) => (
        <Card
          key={category.id}
          className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/20 overflow-hidden"
        >
          <div className={`relative h-48 bg-gradient-to-br ${category.color} overflow-hidden`}>
            <img
              src={category.image || "/placeholder.svg"}
              alt={`${category.title} - ${category.description}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-foreground">
              {category.productCount}
            </div>
          </div>

          <CardContent className="p-6 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <category.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground">{category.title}</h3>
            </div>

            <p className="text-muted-foreground leading-relaxed">{category.description}</p>

            <Button asChild className="w-full group-hover:bg-primary/90 transition-colors">
              <Link href={`/categories/${category.id}`}>
                Browse Products <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
