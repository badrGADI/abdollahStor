import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface CategoryHeaderProps {
  title: string
  description: string
  categoryId: string
}

export function CategoryHeader({ title, description, categoryId }: CategoryHeaderProps) {
  return (
    <section className="py-16 bg-gradient-to-br from-muted/50 to-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <Button variant="ghost" asChild className="text-muted-foreground hover:text-foreground">
            <Link href="/categories">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Categories
            </Link>
          </Button>

          <div className="space-y-4">
            <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">{title}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">{description}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
