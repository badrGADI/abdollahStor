import { Card, CardContent } from "@/components/ui/card"
import { Shield, Heart, DollarSign, Clock, Users, Award } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Premium Quality",
    description:
      "Every product is carefully selected and tested to ensure the highest quality standards for our customers.",
  },
  {
    icon: Heart,
    title: "Trusted by Thousands",
    description: "Over 10,000 satisfied customers trust us for their shopping needs. Join our growing community.",
  },
  {
    icon: DollarSign,
    title: "Affordable Prices",
    description: "We offer competitive pricing without compromising on quality. Great value for your money.",
  },
  {
    icon: Clock,
    title: "5+ Years Experience",
    description: "With over 5 years in the e-commerce industry, we understand what our customers need.",
  },
  {
    icon: Users,
    title: "Customer Satisfaction",
    description: "Our dedicated support team ensures every customer has an exceptional shopping experience.",
  },
  {
    icon: Award,
    title: "Excellence Guarantee",
    description: "We stand behind every product we sell with our commitment to excellence and customer satisfaction.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">Why Choose AbdeolahStore?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover what makes us the preferred choice for quality products and exceptional service
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-accent/20"
            >
              <CardContent className="p-6 space-y-4 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-accent/20 transition-colors">
                  <feature.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
