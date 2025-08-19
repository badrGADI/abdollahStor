"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function ExperienceExcellenceSection() {
  const handleWhatsAppContact = () => {
    const phoneNumber = "1234567890" // Replace with actual phone number
    const message = "Hello! I'd like to learn more about AbdeolahStore and your products."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">
              Ready to Experience Excellence?
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of satisfied customers who trust AbdeolahStore for their online shopping needs
            </p>
          </div>

          <Card className="border-border/50 bg-gradient-to-br from-card to-muted/50">
            <CardContent className="p-8 space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-heading font-semibold text-foreground">Get in Touch</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Have questions about our products or services? Want to learn more about our quality standards or
                  partnership opportunities? Our team is here to help you with all your e-commerce needs.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={handleWhatsAppContact} size="lg" className="text-lg px-8">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Contact Us on WhatsApp
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent" asChild>
                  <a href="mailto:info@abdeolahstore.com">Send Email</a>
                </Button>
              </div>

              <div className="pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  <strong>AbdeolahStore</strong> - Your trusted partner in quality products and exceptional e-commerce
                  experiences since 2019. Committed to customer satisfaction, competitive pricing, and reliable service
                  in online shopping.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
