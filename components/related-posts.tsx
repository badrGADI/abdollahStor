import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock } from "lucide-react"
import Link from "next/link"

// Sample related posts data
const relatedPostsData = {
  beauty: [
    {
      id: "4",
      title: "Skincare Routine for Different Skin Types: A Dermatologist's Guide",
      category: "Beauty & Makeup",
      publishDate: "2024-01-08",
      readTime: "7 min read",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "7",
      title: "Color Theory in Makeup: Choosing the Right Shades for Your Skin Tone",
      category: "Beauty & Makeup",
      publishDate: "2024-01-01",
      readTime: "5 min read",
      image: "/placeholder.svg?height=200&width=300",
    },
  ],
  kitchen: [
    {
      id: "5",
      title: "Meal Prep Made Easy: Kitchen Organization Tips for Busy Professionals",
      category: "Kitchen & Cooking",
      publishDate: "2024-01-05",
      readTime: "4 min read",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "8",
      title: "Knife Skills 101: Essential Cutting Techniques Every Cook Should Know",
      category: "Kitchen & Cooking",
      publishDate: "2023-12-28",
      readTime: "6 min read",
      image: "/placeholder.svg?height=200&width=300",
    },
  ],
  ecommerce: [
    {
      id: "6",
      title: "The Future of Online Shopping: Trends to Watch in 2024",
      category: "E-commerce Tips",
      publishDate: "2024-01-03",
      readTime: "6 min read",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "9",
      title: "Mobile Commerce Optimization: Converting Mobile Visitors to Customers",
      category: "E-commerce Tips",
      publishDate: "2023-12-25",
      readTime: "5 min read",
      image: "/placeholder.svg?height=200&width=300",
    },
  ],
}

interface RelatedPostsProps {
  currentPostId: string
  category: string
}

export function RelatedPosts({ currentPostId, category }: RelatedPostsProps) {
  const relatedPosts = (relatedPostsData[category as keyof typeof relatedPostsData] || []).filter(
    (post) => post.id !== currentPostId,
  )

  if (relatedPosts.length === 0) {
    return null
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-2xl lg:text-3xl font-heading font-bold text-foreground">Related Articles</h2>
          <p className="text-muted-foreground">Continue reading with these related posts</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {relatedPosts.slice(0, 2).map((post) => (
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
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <Button asChild className="w-full bg-transparent" variant="outline">
                  <Link href={`/blogs/${post.id}`}>Read Article</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
