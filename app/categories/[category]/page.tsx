import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProductGrid } from "@/components/product-grid"
import { CategoryHeader } from "@/components/category-header"
import { notFound } from "next/navigation"

const categories = {
  makeup: {
    title: "Makeup & Beauty",
    description: "Discover our premium collection of cosmetics, skincare, and beauty tools from trusted brands",
    keywords: "makeup, cosmetics, beauty products, skincare, beauty tools",
  },
  kitchen: {
    title: "Kitchen Tools & Home",
    description: "Innovative kitchen gadgets and home essentials designed to make your life easier",
    keywords: "kitchen tools, home appliances, cooking gadgets, kitchen accessories",
  },
  electronics: {
    title: "Electronics & Accessories",
    description: "Latest tech gadgets, accessories, and electronic devices to keep you connected",
    keywords: "electronics, tech gadgets, accessories, electronic devices, technology",
  },
  fitness: {
    title: "Fitness & Health",
    description: "Quality fitness equipment and health products to support your wellness journey",
    keywords: "fitness equipment, health products, wellness, exercise gear, fitness accessories",
  },
  fashion: {
    title: "Fashion & Accessories",
    description: "Trendy clothing, accessories, and fashion items to express your unique style",
    keywords: "fashion, clothing, accessories, style, trendy fashion items",
  },
  others: {
    title: "Other Products",
    description: "Explore our diverse collection of quality products across various categories",
    keywords: "various products, miscellaneous items, diverse collection, quality products",
  },
}

export async function generateMetadata({ params }: { params: { category: string } }) {
  const categoryParam = params.category;
  const category = categories[categoryParam as keyof typeof categories];

  if (!category) {
    return {
      title: "Category Not Found - AbdeolahStore",
    };
  }

  return {
    title: `${category.title} - AbdeolahStore`,
    description: category.description,
    keywords: `${category.keywords}, AbdeolahStore, online shopping, quality products`,
  };
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const categoryParam = params.category;
  const category = categories[categoryParam as keyof typeof categories];

  if (!category) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <CategoryHeader title={category.title} description={category.description} categoryId={categoryParam} />
        <ProductGrid categoryId={categoryParam} />
      </main>
      <Footer />
    </div>
  );
}

export async function generateStaticParams() {
  return Object.keys(categories).map((category) => ({
    category,
  }))
}
