import { Card, CardContent } from "@/components/ui/card"

export function AboutStory() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">Our Story</h2>
            <p className="text-lg text-muted-foreground">
              Building trust through quality products and exceptional customer service
            </p>
          </div>

          <div className="space-y-12">
            <Card className="border-border/50">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <h3 className="text-2xl font-heading font-semibold text-foreground">Our Journey</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    Founded with a vision to revolutionize online shopping, AbdeolahStore began as a small e-commerce
                    venture dedicated to providing high-quality products at affordable prices. Over the past 5+ years,
                    we have grown from a startup to a trusted name in the online retail industry, serving thousands of
                    satisfied customers worldwide.
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    Our commitment to excellence in e-commerce has driven us to carefully curate every product in our
                    catalog. From premium makeup and beauty essentials to innovative kitchen tools, cutting-edge
                    electronics, fitness equipment, and fashion accessories, we ensure that every item meets our
                    stringent quality standards before reaching our customers.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To provide exceptional online shopping experiences by offering high-quality products, competitive
                    prices, and outstanding customer service. We strive to be the go-to destination for customers
                    seeking reliable, affordable, and premium products across diverse categories.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="p-6">
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To become the leading e-commerce platform known for trust, quality, and customer satisfaction. We
                    envision a future where every customer feels confident in their purchase decisions and experiences
                    unparalleled service excellence.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
