import { MessageCircle, Mail, Phone } from "lucide-react"

export function ContactHero() {
  return (
    <section className="py-16 bg-gradient-to-br from-background via-card to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6">
          <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground">Get in Touch</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're here to help with your questions, partnership opportunities, and custom requests
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">WhatsApp</div>
                <div className="text-sm text-muted-foreground">Quick Response</div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Mail className="h-5 w-5 text-accent" />
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">Email</div>
                <div className="text-sm text-muted-foreground">Detailed Inquiries</div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">Phone</div>
                <div className="text-sm text-muted-foreground">Direct Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
