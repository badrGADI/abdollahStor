import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User, ArrowRight } from "lucide-react"
import Link from "next/link"

// Sample blog posts data
const blogPosts = [
  {
    id: "1",
    title: "10 Essential Makeup Tips for Beginners: Your Complete Guide to Flawless Beauty",
    excerpt:
      "Master the basics of makeup application with our comprehensive guide. Learn about foundation matching, eyeshadow blending, and creating the perfect everyday look.",
    category: "Beauty & Makeup",
    categorySlug: "beauty",
    author: "Sarah Johnson",
    publishDate: "2024-01-15",
    readTime: "8 min read",
    image: "/placeholder.svg?height=300&width=500",
    featured: true,
  },
  {
    id: "2",
    title: "Kitchen Tool Essentials: 15 Must-Have Gadgets for Every Home Cook",
    excerpt:
      "Discover the essential kitchen tools that will transform your cooking experience. From basic utensils to innovative gadgets, we cover everything you need.",
    category: "Kitchen & Cooking",
    categorySlug: "kitchen",
    author: "Chef Michael Chen",
    publishDate: "2024-01-12",
    readTime: "6 min read",
    image: "/placeholder.svg?height=300&width=500",
    featured: false,
  },
  {
    id: "3",
    title: "E-commerce Success: How to Build Customer Trust in Online Shopping",
    excerpt:
      "Learn the key strategies that successful e-commerce businesses use to build trust and increase customer loyalty in the competitive online marketplace.",
    category: "E-commerce Tips",
    categorySlug: "ecommerce",
    author: "David Rodriguez",
    publishDate: "2024-01-10",
    readTime: "5 min read",
    image: "/placeholder.svg?height=300&width=500",
    featured: false,
  },
  {
    id: "4",
    title: "Skincare Routine for Different Skin Types: A Dermatologist's Guide",
    excerpt:
      "Understand your skin type and create a personalized skincare routine that works. Expert advice on products and techniques for healthy, glowing skin.",
    category: "Beauty & Makeup",
    categorySlug: "beauty",
    author: "Dr. Emily Watson",
    publishDate: "2024-01-08",
    readTime: "7 min read",
    image: "/placeholder.svg?height=300&width=500",
    featured: false,
  },
  {
    id: "5",
    title: "Meal Prep Made Easy: Kitchen Organization Tips for Busy Professionals",
    excerpt:
      "Streamline your meal preparation with smart kitchen organization strategies. Save time and eat healthier with these practical tips and tools.",
    category: "Kitchen & Cooking",
    categorySlug: "kitchen",
    author: "Lisa Thompson",
    publishDate: "2024-01-05",
    readTime: "4 min read",
    image: "/placeholder.svg?height=300&width=500",
    featured: false,
  },
  {
    id: "6",
    title: "The Future of Online Shopping: Trends to Watch in 2024",
    excerpt:
      "Explore the latest trends shaping the e-commerce landscape. From AI-powered recommendations to sustainable shopping, discover what's next.",
    category: "E-commerce Tips",
    categorySlug: "ecommerce",
    author: "Tech Analyst Team",
    publishDate: "2024-01-03",
    readTime: "6 min read",
    image: "/placeholder.svg?height=300&width=500",
    featured: false,
  },
]

export function BlogGrid() {
  const featuredPost = blogPosts.find((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Post */}
        {featuredPost && (
          <div className="mb-16">
            <div className="text-center space-y-4 mb-8">
              <h2 className="text-2xl font-heading font-bold text-foreground">Featured Article</h2>
            </div>

            <Card className="overflow-hidden border-border/50 hover:shadow-xl transition-shadow">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="aspect-video lg:aspect-square overflow-hidden">
                  <img
                    src={featuredPost.image || "/placeholder.svg"}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-8 flex flex-col justify-center space-y-6">
                  <div className="space-y-4">
                    <Badge variant="secondary">{featuredPost.category}</Badge>
                    <h3 className="text-2xl lg:text-3xl font-heading font-bold text-foreground leading-tight">
                      {featuredPost.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{featuredPost.excerpt}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{featuredPost.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(featuredPost.publishDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{featuredPost.readTime}</span>
                      </div>
                    </div>
                  </div>

                  <Button asChild size="lg">
                    <Link href={`/blogs/${featuredPost.id}`}>
                      Read Full Article <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </div>
            </Card>
          </div>
        )}

        {/* Regular Posts Grid */}
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-heading font-bold text-foreground">Latest Articles</h2>
            <p className="text-muted-foreground">Stay updated with our latest tips and insights</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <Card
                key={post.id}
                className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20 overflow-hidden"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <CardContent className="p-6 space-y-4">
                  <div className="space-y-3">
                    <Badge variant="outline">{post.category}</Badge>
                    <h3 className="text-xl font-heading font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground line-clamp-3">{post.excerpt}</p>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <Button asChild className="w-full bg-transparent" variant="outline">
                    <Link href={`/blogs/${post.id}`}>Read More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
