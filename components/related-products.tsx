"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, MessageCircle } from "lucide-react"
import Link from "next/link"

// Sample related products data
const relatedProductsData = {
  makeup: [
    {
      id: "2",
      name: "Professional Makeup Brushes",
      price: "$29.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.9,
      reviews: 89,
    },
    {
      id: "3",
      name: "Luxury Lipstick Collection",
      price: "$35.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 156,
    },
    {
      id: "4",
      name: "Eye Shadow Palette",
      price: "$22.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 203,
    },
  ],
  kitchen: [
    {
      id: "6",
      name: "Professional Chef Knife Set",
      price: "$89.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.9,
      reviews: 234,
    },
    {
      id: "7",
      name: "Non-Stick Cookware Set",
      price: "$129.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 189,
    },
    {
      id: "8",
      name: "Electric Food Processor",
      price: "$79.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 145,
    },
  ],
  electronics: [
    {
      id: "10",
      name: "Smartphone Camera Lens Kit",
      price: "$34.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 98,
    },
    {
      id: "11",
      name: "Portable Power Bank",
      price: "$24.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.9,
      reviews: 267,
    },
    {
      id: "12",
      name: "Smart Watch Fitness Tracker",
      price: "$149.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 178,
    },
  ],
}

interface RelatedProductsProps {
  currentProductId: string
  category: string
}

export function RelatedProducts({ currentProductId, category }: RelatedProductsProps) {
  const relatedProducts = (relatedProductsData[category as keyof typeof relatedProductsData] || []).filter(
    (product) => product.id !== currentProductId,
  )

  if (relatedProducts.length === 0) {
    return null
  }

  const handleWhatsAppContact = (productName: string) => {
    const phoneNumber = "1234567890" // Replace with actual phone number
    const message = `Hello, I'm interested in ${productName}.`
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-2xl lg:text-3xl font-heading font-bold text-foreground">Related Products</h2>
          <p className="text-muted-foreground">You might also be interested in these products</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedProducts.slice(0, 3).map((product) => (
            <Card
              key={product.id}
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20"
            >
              <div className="aspect-square overflow-hidden rounded-t-lg">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <CardContent className="p-4 space-y-3">
                <div className="space-y-2">
                  <h3 className="font-heading font-semibold text-foreground line-clamp-2">{product.name}</h3>

                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">({product.reviews})</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xl font-heading font-bold text-primary">{product.price}</span>
                </div>

                <div className="space-y-2">
                  <Button asChild className="w-full" size="sm">
                    <Link href={`/products/${product.id}`}>View Details</Link>
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full bg-transparent"
                    onClick={() => handleWhatsAppContact(product.name)}
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Contact on WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
