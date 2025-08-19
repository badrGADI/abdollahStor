"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageCircle, Star } from "lucide-react"
import Link from "next/link"

// Sample product data - in a real app, this would come from a database
const sampleProducts = {
  makeup: [
    {
      id: "1",
      name: "Premium Foundation Set",
      price: "$45.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 124,
    },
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
    // Additional products for pagination test
    {
      id: "5",
      name: "Matte Liquid Lipstick",
      price: "$19.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 110,
    },
    {
      id: "6",
      name: "Waterproof Mascara",
      price: "$15.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 98,
    },
    {
      id: "7",
      name: "Blush Palette",
      price: "$25.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.9,
      reviews: 134,
    },
    {
      id: "8",
      name: "Highlighter Kit",
      price: "$27.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 120,
    },
    {
      id: "9",
      name: "Brow Definer Pencil",
      price: "$12.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 77,
    },
    {
      id: "10",
      name: "Setting Spray",
      price: "$18.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 88,
    },
    {
      id: "11",
      name: "Makeup Remover Wipes",
      price: "$9.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 65,
    },
    {
      id: "12",
      name: "Compact Mirror",
      price: "$7.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.4,
      reviews: 54,
    },
    {
      id: "13",
      name: "Makeup Sponge Set",
      price: "$14.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 101,
    },
    {
      id: "14",
      name: "Cream Concealer",
      price: "$16.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 92,
    },
  ],
  kitchen: [
    {
      id: "5",
      name: "Smart Kitchen Scale",
      price: "$39.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 167,
    },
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
      id: "9",
      name: "Wireless Bluetooth Headphones",
      price: "$59.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 312,
    },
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
  fitness: [
    {
      id: "13",
      name: "Adjustable Dumbbells Set",
      price: "$199.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 156,
    },
    {
      id: "14",
      name: "Yoga Mat Premium",
      price: "$29.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.9,
      reviews: 234,
    },
    {
      id: "15",
      name: "Resistance Bands Set",
      price: "$19.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 189,
    },
    {
      id: "16",
      name: "Protein Shaker Bottle",
      price: "$12.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 145,
    },
  ],
  fashion: [
    {
      id: "17",
      name: "Designer Handbag",
      price: "$89.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 123,
    },
    {
      id: "18",
      name: "Stylish Sunglasses",
      price: "$39.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 167,
    },
    {
      id: "19",
      name: "Fashion Jewelry Set",
      price: "$24.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.9,
      reviews: 234,
    },
    {
      id: "20",
      name: "Premium Leather Wallet",
      price: "$49.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 189,
    },
  ],
  others: [
    {
      id: "21",
      name: "Aromatherapy Diffuser",
      price: "$34.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 145,
    },
    {
      id: "22",
      name: "Travel Organizer Set",
      price: "$19.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 178,
    },
    {
      id: "23",
      name: "LED Desk Lamp",
      price: "$29.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.9,
      reviews: 234,
    },
    {
      id: "24",
      name: "Bluetooth Speaker",
      price: "$44.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 156,
    },
  ],
}

import { useSearchParams, usePathname, useRouter } from "next/navigation"

interface ProductGridProps {
  categoryId: string
}

export function ProductGrid({ categoryId }: ProductGridProps) {
  const products = sampleProducts[categoryId as keyof typeof sampleProducts] || []
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  const page = parseInt(searchParams.get("page") || "1", 10)
  const pageSize = 12
  const totalPages = Math.ceil(products.length / pageSize)
  const paginatedProducts = products.slice((page - 1) * pageSize, page * pageSize)

  const handleWhatsAppContact = (productName: string) => {
    const phoneNumber = "1234567890" // Replace with actual phone number
    const message = `Hello, I'm interested in ${productName}.`
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const goToPage = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", newPage.toString())
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {paginatedProducts.map((product) => (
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

        {products.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">No products found in this category.</p>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center mt-10 gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => goToPage(page - 1)}
            >
              Previous
            </Button>
            {[...Array(totalPages)].map((_, i) => (
              <Button
                key={i + 1}
                variant={page === i + 1 ? "default" : "outline"}
                size="sm"
                onClick={() => goToPage(i + 1)}
              >
                {i + 1}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages}
              onClick={() => goToPage(page + 1)}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
