import { Search, BookOpen, TrendingUp } from "lucide-react"

export function BlogHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-background via-card to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground">
              Expert Tips & <span className="text-primary">Insights</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover the latest trends, expert advice, and insider tips on beauty, kitchen essentials, and smart
              shopping
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">Expert Guides</div>
                <div className="text-sm text-muted-foreground">In-depth tutorials</div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">Latest Trends</div>
                <div className="text-sm text-muted-foreground">Stay updated</div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Search className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">Product Reviews</div>
                <div className="text-sm text-muted-foreground">Honest insights</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
