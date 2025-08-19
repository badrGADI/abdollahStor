import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProductDetails } from "@/components/product-details"
import { RelatedProducts } from "@/components/related-products"
import { notFound } from "next/navigation"

// Sample product data - in a real app, this would come from a database
const allProducts = {
  "1": {
    id: "1",
    name: "Premium Foundation Set",
    price: "$45.99",
    originalPrice: "$59.99",
    category: "makeup",
    categoryName: "Makeup & Beauty",
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    rating: 4.8,
    reviews: 124,
    description:
      "Transform your complexion with our Premium Foundation Set. This comprehensive collection includes multiple shades and formulations to achieve the perfect base for any look. Each foundation is crafted with high-quality ingredients that provide long-lasting coverage while nourishing your skin.",
    features: [
      "Full coverage formula",
      "Long-lasting 12+ hours",
      "Available in 15 shades",
      "Buildable coverage",
      "Suitable for all skin types",
      "Cruelty-free and vegan",
    ],
    specifications: {
      Brand: "AbdeolahStore Premium",
      Volume: "30ml per bottle",
      Coverage: "Full Coverage",
      Finish: "Natural Matte",
      "Skin Type": "All Skin Types",
      SPF: "SPF 15",
    },
    inStock: true,
    stockCount: 25,
  },
  "2": {
    id: "2",
    name: "Professional Makeup Brushes",
    price: "$29.99",
    originalPrice: "$39.99",
    category: "makeup",
    categoryName: "Makeup & Beauty",
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    rating: 4.9,
    reviews: 89,
    description:
      "Elevate your makeup application with our Professional Makeup Brushes set. This comprehensive collection includes all the essential brushes you need for flawless makeup application, from foundation to eyeshadow blending.",
    features: [
      "12-piece brush set",
      "Synthetic bristles",
      "Ergonomic handles",
      "Professional quality",
      "Easy to clean",
      "Includes storage pouch",
    ],
    specifications: {
      Brand: "AbdeolahStore Pro",
      Material: "Synthetic Bristles",
      Handle: "Wooden with Metal Ferrule",
      "Set Size": "12 Brushes",
      Storage: "Included Pouch",
      Care: "Easy Clean Formula",
    },
    inStock: true,
    stockCount: 18,
  },
  "5": {
    id: "5",
    name: "Smart Kitchen Scale",
    price: "$39.99",
    originalPrice: "$49.99",
    category: "kitchen",
    categoryName: "Kitchen Tools & Home",
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    rating: 4.8,
    reviews: 167,
    description:
      "Revolutionize your cooking with our Smart Kitchen Scale. This precision instrument connects to your smartphone for advanced nutritional tracking and recipe scaling, making it perfect for health-conscious cooks and baking enthusiasts.",
    features: [
      "Bluetooth connectivity",
      "Nutritional tracking app",
      "Precision to 1g accuracy",
      "11lb/5kg capacity",
      "Rechargeable battery",
      "Tempered glass surface",
    ],
    specifications: {
      Brand: "AbdeolahStore Smart",
      Capacity: "11 lbs / 5 kg",
      Accuracy: "1g precision",
      Connectivity: "Bluetooth 5.0",
      Battery: "Rechargeable Li-ion",
      Surface: "Tempered Glass",
    },
    inStock: true,
    stockCount: 12,
  },
  "9": {
    id: "9",
    name: "Wireless Bluetooth Headphones",
    price: "$59.99",
    originalPrice: "$79.99",
    category: "electronics",
    categoryName: "Electronics & Accessories",
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    rating: 4.8,
    reviews: 312,
    description:
      "Experience premium audio quality with our Wireless Bluetooth Headphones. Featuring active noise cancellation, superior sound quality, and all-day comfort, these headphones are perfect for music lovers, commuters, and professionals.",
    features: [
      "Active noise cancellation",
      "30-hour battery life",
      "Quick charge technology",
      "Premium sound drivers",
      "Comfortable over-ear design",
      "Built-in microphone",
    ],
    specifications: {
      Brand: "AbdeolahStore Audio",
      "Battery Life": "30 hours",
      Charging: "USB-C Quick Charge",
      Connectivity: "Bluetooth 5.2",
      Drivers: "40mm Premium",
      Weight: "250g",
    },
    inStock: true,
    stockCount: 8,
  },
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const product = allProducts[params.id as keyof typeof allProducts]

  if (!product) {
    return {
      title: "Product Not Found - AbdeolahStore",
    }
  }

  return {
    title: `${product.name} - ${product.categoryName} | AbdeolahStore`,
    description: product.description,
    keywords: `${product.name}, ${product.categoryName}, ${product.category}, online shopping, AbdeolahStore, quality products`,
    openGraph: {
      title: `${product.name} - AbdeolahStore`,
      description: product.description,
      images: [product.images[0]],
      type: "product",
    },
  }
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = allProducts[params.id as keyof typeof allProducts]

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <ProductDetails product={product} />
        <RelatedProducts currentProductId={product.id} category={product.category} />
      </main>
      <Footer />
    </div>
  )
}

export async function generateStaticParams() {
  return Object.keys(allProducts).map((id) => ({
    id,
  }))
}
