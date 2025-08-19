import { Card, CardContent } from "@/components/ui/card"
import { Shield, Heart, DollarSign, Clock, Users, Award, Truck, Headphones } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Quality Assurance",
    description:
      "Every product undergoes rigorous quality checks to ensure it meets our high standards. We partner only with trusted suppliers and brands to guarantee authenticity and excellence.",
  },
  {
    icon: Heart,
    title: "Customer-Centric Approach",
    description:
      "Our customers are at the heart of everything we do. We listen to feedback, continuously improve our services, and go above and beyond to exceed expectations in online shopping.",
  },
  {
    icon: DollarSign,
    title: "Competitive Pricing",
    description:
      "We believe quality shouldn't break the bank. Our strategic partnerships and efficient operations allow us to offer premium products at competitive prices without compromising on quality.",
  },
  {
    icon: Clock,
    title: "Years of Experience",
    description:
      "With over 5 years in the e-commerce industry, we've refined our processes, built strong supplier relationships, and developed expertise in delivering exceptional online shopping experiences.",
  },
  {
    icon: Users,
    title: "Community Trust",
    description:
      "Our growing community of 10,000+ satisfied customers is a testament to our commitment to quality, reliability, and exceptional service in the competitive e-commerce landscape.",
  },
  {
    icon: Award,
    title: "Excellence Commitment",
    description:
      "We're committed to continuous improvement and excellence in every aspect of our business, from product curation to customer service and delivery logistics.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description:
      "Fast, secure, and reliable shipping ensures your products reach you safely and on time. We work with trusted logistics partners to guarantee smooth delivery experiences.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Our dedicated customer support team is available around the clock to assist with any questions, concerns, or issues. Your satisfaction is our top priority.",
  },
]

export function AboutValues() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">Our Values & Commitment</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The principles that guide our e-commerce excellence and customer satisfaction
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20"
            >
              <CardContent className="p-6 space-y-4 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
