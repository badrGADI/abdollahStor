import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { Button } from "@/components/ui/button"

const services = [
  {
    image: "/placeholder.svg?height=300&width=400",
    title: "Makeup & Beauty",
    description: "Premium cosmetics, skincare, and beauty tools from trusted brands to enhance your natural beauty.",
  },
  {
    image: "/placeholder.svg?height=300&width=400",
    title: "Kitchen Tools & Home",
    description: "Innovative kitchen gadgets and home essentials designed to make cooking and living easier.",
  },
  {
    image: "/placeholder.svg?height=300&width=400",
    title: "Electronics & Accessories",
    description: "Latest tech gadgets, accessories, and electronic devices to keep you connected and productive.",
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">Our Product Categories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our diverse range of high-quality products carefully selected to meet all your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20"
            >
              <CardContent className="p-6 space-y-4 flex flex-col items-center">
                <div className="w-full h-48 rounded-lg overflow-hidden bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Image src={service.image} alt={service.title} width={400} height={300} className="object-cover w-full h-full" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground text-center">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-center">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <Button asChild>
            <a href="/categories">Show All Categories</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
