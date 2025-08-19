import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { Button } from "@/components/ui/button"

const featuredProducts = [
  {
    id: "1",
    name: "Premium Foundation Set",
    price: "$45.99",
    image: "/placeholder.svg?height=300&width=300",
  },
  {
    id: "5",
    name: "Smart Kitchen Scale",
    price: "$39.99",
    image: "/placeholder.svg?height=300&width=300",
  },
  {
    id: "9",
    name: "Wireless Bluetooth Headphones",
    price: "$59.99",
    image: "/placeholder.svg?height=300&width=300",
  },
]

export function HomeProductsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">Featured Products</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of our best-selling and most popular products
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
              <div className="w-full h-48 rounded-t-lg overflow-hidden bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Image src={product.image} alt={product.name} width={300} height={300} className="object-cover w-full h-full" />
              </div>
              <CardContent className="p-6 space-y-4 flex flex-col items-center">
                <h3 className="text-xl font-heading font-semibold text-foreground text-center">{product.name}</h3>
                <span className="text-xl font-bold text-primary">{product.price}</span>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <Button asChild>
            <a href="/categories">Show All Products</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
