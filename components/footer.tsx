import Link from "next/link"
import { ShoppingBag, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <ShoppingBag className="h-8 w-8 text-primary" />
              <span className="font-heading text-xl font-bold text-foreground">AbdeolahStore</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Your trusted destination for quality products. From makeup to kitchen tools, we curate the best for your
              lifestyle.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-foreground">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/categories" className="block text-muted-foreground hover:text-primary transition-colors">
                Categories
              </Link>
              <Link href="/about" className="block text-muted-foreground hover:text-primary transition-colors">
                About Us
              </Link>
              <Link href="/blogs" className="block text-muted-foreground hover:text-primary transition-colors">
                Blog
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-foreground">Categories</h3>
            <div className="space-y-2">
              <Link
                href="/categories/makeup"
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                Makeup & Beauty
              </Link>
              <Link
                href="/categories/kitchen"
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                Kitchen Tools
              </Link>
              <Link
                href="/categories/electronics"
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                Electronics
              </Link>
              <Link
                href="/categories/fitness"
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                Fitness & Health
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-foreground">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">info@abdeolahstore.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">123 Commerce St, City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-muted-foreground">
            © 2024 AbdeolahStore. All rights reserved. | Quality products for every need.
          </p>
        </div>
      </div>
    </footer>
  )
}
