"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageCircle, Mail, Phone, MapPin, Clock, Globe } from "lucide-react"

export function ContactInfo() {
  const handleWhatsAppContact = () => {
    const phoneNumber = "1234567890" // Replace with actual phone number
    const message = "Hello! I'd like to get in touch with AbdeolahStore."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-heading font-bold text-foreground">Contact Information</h2>
            <p className="text-muted-foreground">Multiple ways to reach our team</p>
          </div>

          <div className="space-y-4">
            {/* WhatsApp Contact */}
            <Card className="border-border/50 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <MessageCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">WhatsApp</h3>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                      <p className="text-sm text-muted-foreground">Quick response guaranteed</p>
                    </div>
                  </div>
                  <Button onClick={handleWhatsAppContact} size="sm">
                    Chat Now
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Email Contact */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">Email</h3>
                    <p className="text-muted-foreground">info@abdeolahstore.com</p>
                    <p className="text-sm text-muted-foreground">For detailed inquiries</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Phone Contact */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Phone className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">Phone</h3>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    <p className="text-sm text-muted-foreground">Direct customer support</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Business Hours */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Clock className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">Business Hours</h3>
                    <p className="text-muted-foreground">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-sm text-muted-foreground">Weekend support via WhatsApp</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Address */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">Address</h3>
                    <p className="text-muted-foreground">123 Commerce Street</p>
                    <p className="text-muted-foreground">Business District, City 12345</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Website */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Globe className="h-6 w-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">Website</h3>
                    <p className="text-muted-foreground">www.abdeolahstore.com</p>
                    <p className="text-sm text-muted-foreground">Browse our complete catalog</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-6 text-center space-y-4">
              <h3 className="font-heading font-semibold text-foreground">Partnership Opportunities</h3>
              <p className="text-muted-foreground text-sm">
                Interested in becoming a supplier or business partner? We're always looking for quality brands and
                innovative products to add to our catalog.
              </p>
              <Button variant="outline" size="sm" className="bg-transparent">
                <Mail className="mr-2 h-4 w-4" />
                partnerships@abdeolahstore.com
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
