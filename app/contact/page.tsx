import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact-hero"
import { ContactForm } from "@/components/contact-form"
import { ContactInfo } from "@/components/contact-info"

export const metadata = {
  title: "Contact Us - AbdeolahStore | Get in Touch for Support & Partnerships",
  description:
    "Contact AbdeolahStore for customer support, partnership opportunities, or custom requests. Reach us via WhatsApp, email, or phone for quick assistance with your online shopping needs.",
  keywords:
    "contact AbdeolahStore, customer support, partnership opportunities, custom requests, WhatsApp contact, email support, phone support, e-commerce assistance",
  openGraph: {
    title: "Contact AbdeolahStore - Customer Support & Partnerships",
    description:
      "Get in touch with AbdeolahStore for support, partnerships, or custom requests. Multiple contact options available.",
    type: "website",
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <ContactHero />
        <div className="grid lg:grid-cols-2 gap-0">
          <ContactForm />
          <ContactInfo />
        </div>
      </main>
      <Footer />
    </div>
  )
}
