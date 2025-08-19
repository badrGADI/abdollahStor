import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BlogPost } from "@/components/blog-post"
import { RelatedPosts } from "@/components/related-posts"
import { notFound } from "next/navigation"

// Sample blog posts data (in a real app, this would come from a database)
const blogPosts = {
  "1": {
    id: "1",
    title: "10 Essential Makeup Tips for Beginners: Your Complete Guide to Flawless Beauty",
    excerpt:
      "Master the basics of makeup application with our comprehensive guide. Learn about foundation matching, eyeshadow blending, and creating the perfect everyday look.",
    content: `
      <p>Starting your makeup journey can feel overwhelming with countless products, techniques, and trends to navigate. Whether you're a complete beginner or looking to refine your skills, this comprehensive guide will help you master the fundamentals of makeup application.</p>

      <h2>1. Start with Skincare: The Foundation of Great Makeup</h2>
      <p>Before applying any makeup, ensure your skin is clean, moisturized, and primed. A good skincare routine creates the perfect canvas for makeup application and helps your products last longer throughout the day.</p>

      <h2>2. Choose the Right Foundation Shade</h2>
      <p>The key to natural-looking makeup is finding your perfect foundation match. Test shades on your jawline in natural light, and choose a formula that suits your skin type - whether it's dry, oily, or combination.</p>

      <h2>3. Master the Art of Eyeshadow Blending</h2>
      <p>Blending is crucial for professional-looking eyeshadow. Use a fluffy brush to blend harsh lines, and remember to build color gradually. Start with lighter shades and gradually add depth with darker tones.</p>

      <h2>4. Perfect Your Eyeliner Application</h2>
      <p>For beginners, start with a pencil eyeliner as it's more forgiving than liquid. Practice creating thin lines close to the lash line, and don't worry about making both eyes identical - they're sisters, not twins!</p>

      <h2>5. Enhance Your Natural Brows</h2>
      <p>Well-groomed eyebrows frame your face beautifully. Use a brow pencil or powder to fill in sparse areas, following your natural brow shape. Remember to blend for a natural finish.</p>

      <h2>6. Apply Mascara Like a Pro</h2>
      <p>Wiggle the mascara wand at the base of your lashes and sweep upward. For extra volume, apply multiple thin coats rather than one thick coat to avoid clumping.</p>

      <h2>7. Add a Natural Flush with Blush</h2>
      <p>Smile and apply blush to the apples of your cheeks, blending upward toward your temples. Choose a shade that mimics your natural flush for the most flattering result.</p>

      <h2>8. Highlight Your Best Features</h2>
      <p>Use highlighter on the high points of your face - cheekbones, nose bridge, cupid's bow, and inner corners of your eyes. A little goes a long way for a natural glow.</p>

      <h2>9. Choose Lip Colors That Complement You</h2>
      <p>Start with lip colors close to your natural lip tone. Nude pinks, berry shades, and classic reds are versatile options that work for most occasions and skin tones.</p>

      <h2>10. Practice Makes Perfect</h2>
      <p>Don't expect perfection immediately. Makeup is an art that improves with practice. Experiment with different techniques and products to find what works best for your unique features.</p>

      <h2>Essential Tools for Beginners</h2>
      <p>Invest in quality brushes and tools. You'll need foundation brushes or beauty sponges, eyeshadow brushes, an eyeliner brush, and a good set of makeup brushes for blending and application.</p>

      <h2>Final Thoughts</h2>
      <p>Remember, makeup should enhance your natural beauty, not mask it. Start with basic techniques and gradually experiment with more advanced looks as you build confidence. Most importantly, have fun with the process and don't be afraid to make mistakes - they're part of learning!</p>
    `,
    category: "Beauty & Makeup",
    categorySlug: "beauty",
    author: "Sarah Johnson",
    authorBio: "Professional makeup artist with over 8 years of experience in beauty and cosmetics.",
    publishDate: "2024-01-15",
    readTime: "8 min read",
    image: "/placeholder.svg?height=600&width=1200",
    tags: ["makeup tips", "beauty guide", "beginner makeup", "cosmetics", "beauty tutorial"],
  },
  "2": {
    id: "2",
    title: "Kitchen Tool Essentials: 15 Must-Have Gadgets for Every Home Cook",
    excerpt:
      "Discover the essential kitchen tools that will transform your cooking experience. From basic utensils to innovative gadgets, we cover everything you need.",
    content: `
      <p>A well-equipped kitchen is the foundation of great cooking. Whether you're a beginner cook or looking to upgrade your culinary arsenal, having the right tools can make all the difference in your cooking experience and results.</p>

      <h2>Essential Cutting Tools</h2>
      <h3>1. Chef's Knife</h3>
      <p>A high-quality chef's knife is the most important tool in any kitchen. Look for an 8-10 inch blade that feels comfortable in your hand. A good chef's knife can handle 90% of your cutting tasks.</p>

      <h3>2. Paring Knife</h3>
      <p>Perfect for detailed work like peeling fruits, deveining shrimp, or creating garnishes. A 3-4 inch blade is ideal for precision tasks.</p>

      <h3>3. Cutting Board</h3>
      <p>Invest in both wood and plastic cutting boards. Use wood for fruits and vegetables, and plastic for raw meats to prevent cross-contamination.</p>

      <h2>Cooking Essentials</h2>
      <h3>4. Cast Iron Skillet</h3>
      <p>Versatile and durable, a cast iron skillet can go from stovetop to oven. Perfect for searing, frying, and even baking. With proper care, it will last generations.</p>

      <h3>5. Non-Stick Pan</h3>
      <p>Essential for cooking eggs, pancakes, and delicate foods. Choose a medium-sized pan with a heavy bottom for even heat distribution.</p>

      <h3>6. Dutch Oven</h3>
      <p>Perfect for braising, stewing, and making soups. The heavy lid traps moisture, making it ideal for slow-cooking tough cuts of meat.</p>

      <h2>Measuring and Mixing Tools</h2>
      <h3>7. Measuring Cups and Spoons</h3>
      <p>Accurate measurements are crucial for successful cooking and baking. Invest in both dry and liquid measuring cups.</p>

      <h3>8. Kitchen Scale</h3>
      <p>For precise measurements, especially in baking, a digital kitchen scale is invaluable. It's more accurate than volume measurements.</p>

      <h3>9. Mixing Bowls</h3>
      <p>A set of various-sized mixing bowls is essential. Stainless steel or glass bowls are versatile and easy to clean.</p>

      <h2>Specialized Tools</h2>
      <h3>10. Instant-Read Thermometer</h3>
      <p>Take the guesswork out of cooking meat and poultry. An instant-read thermometer ensures food safety and perfect doneness.</p>

      <h3>11. Microplane Grater</h3>
      <p>Perfect for zesting citrus, grating hard cheeses, and mincing garlic. The sharp blades create fine, even results.</p>

      <h3>12. Tongs</h3>
      <p>Your hands' extension in the kitchen. Perfect for flipping, turning, and serving. Choose tongs with a good grip and heat-resistant tips.</p>

      <h2>Food Preparation Tools</h2>
      <h3>13. Food Processor</h3>
      <p>Saves time on chopping, slicing, and pureeing. Great for making sauces, doughs, and quickly preparing vegetables.</p>

      <h3>14. Stand Mixer</h3>
      <p>Essential for serious bakers. Perfect for kneading dough, whipping cream, and mixing batters. The attachments expand its versatility.</p>

      <h3>15. Quality Can Opener</h3>
      <p>Often overlooked but essential. A good can opener should cut smoothly and leave no sharp edges.</p>

      <h2>Maintenance Tips</h2>
      <p>Keep your tools in good condition by cleaning them properly after each use. Sharp knives are safer than dull ones, so invest in regular sharpening. Store tools properly to prevent damage and extend their lifespan.</p>

      <h2>Building Your Collection</h2>
      <p>You don't need to buy everything at once. Start with the basics and gradually add tools as you discover new cooking techniques and recipes. Quality over quantity is key - it's better to have a few excellent tools than many mediocre ones.</p>
    `,
    category: "Kitchen & Cooking",
    categorySlug: "kitchen",
    author: "Chef Michael Chen",
    authorBio: "Professional chef and culinary instructor with 15 years of experience in restaurant kitchens.",
    publishDate: "2024-01-12",
    readTime: "6 min read",
    image: "/placeholder.svg?height=600&width=1200",
    tags: ["kitchen tools", "cooking essentials", "kitchen gadgets", "home cooking", "culinary equipment"],
  },
  "3": {
    id: "3",
    title: "E-commerce Success: How to Build Customer Trust in Online Shopping",
    excerpt:
      "Learn the key strategies that successful e-commerce businesses use to build trust and increase customer loyalty in the competitive online marketplace.",
    content: `
      <p>In the digital marketplace, trust is the currency that drives sales and builds lasting customer relationships. With increasing competition and consumer awareness, establishing credibility has become more crucial than ever for e-commerce success.</p>

      <h2>The Foundation of Trust: Website Security and Design</h2>
      <p>Your website is often the first impression customers have of your business. A professional, secure, and user-friendly design immediately communicates credibility. Ensure your site has SSL certificates, clear navigation, and mobile responsiveness.</p>

      <h2>Transparent Product Information</h2>
      <h3>Detailed Product Descriptions</h3>
      <p>Provide comprehensive product information including specifications, dimensions, materials, and care instructions. The more information you provide, the more confident customers feel about their purchase decisions.</p>

      <h3>High-Quality Images and Videos</h3>
      <p>Multiple high-resolution images from different angles, along with product videos, help customers understand exactly what they're buying. This reduces returns and increases satisfaction.</p>

      <h2>Customer Reviews and Social Proof</h2>
      <p>Authentic customer reviews are one of the most powerful trust-building tools. Display both positive and negative reviews to show transparency. Respond professionally to all feedback, especially negative reviews.</p>

      <h3>User-Generated Content</h3>
      <p>Encourage customers to share photos and videos of your products in use. This authentic content serves as powerful social proof and helps potential customers visualize the products in their own lives.</p>

      <h2>Clear Policies and Communication</h2>
      <h3>Return and Refund Policies</h3>
      <p>Make your return policy easily accessible and straightforward. A generous return policy shows confidence in your products and reduces purchase anxiety.</p>

      <h3>Shipping Information</h3>
      <p>Provide clear shipping costs, delivery timeframes, and tracking information. Surprise shipping costs are a major cause of cart abandonment.</p>

      <h2>Customer Service Excellence</h2>
      <h3>Multiple Contact Options</h3>
      <p>Offer various ways for customers to reach you - phone, email, live chat, and social media. Quick response times show that you value customer concerns.</p>

      <h3>FAQ Section</h3>
      <p>A comprehensive FAQ section addresses common concerns and shows that you understand your customers' needs. This also reduces the burden on your customer service team.</p>

      <h2>Payment Security and Options</h2>
      <p>Offer multiple secure payment options including credit cards, PayPal, and other trusted payment gateways. Display security badges and certifications prominently during checkout.</p>

      <h2>Building Long-term Relationships</h2>
      <h3>Email Marketing</h3>
      <p>Regular, valuable email communication keeps your brand top-of-mind. Share tips, product updates, and exclusive offers to maintain engagement.</p>

      <h3>Loyalty Programs</h3>
      <p>Reward repeat customers with loyalty programs, exclusive discounts, or early access to new products. This encourages repeat purchases and builds brand loyalty.</p>

      <h2>Handling Mistakes Gracefully</h2>
      <p>When errors occur (and they will), how you handle them defines your brand. Quick acknowledgment, sincere apologies, and fair resolutions can turn negative experiences into positive ones.</p>

      <h2>Measuring Trust and Success</h2>
      <p>Monitor metrics like customer lifetime value, repeat purchase rates, and Net Promoter Score (NPS) to gauge how well you're building trust. Regular customer surveys can provide valuable insights.</p>

      <h2>The Long-term Perspective</h2>
      <p>Building trust is not a one-time effort but an ongoing commitment. Consistency in quality, service, and communication creates the foundation for sustainable e-commerce success. Remember, it takes time to build trust but only moments to lose it.</p>
    `,
    category: "E-commerce Tips",
    categorySlug: "ecommerce",
    author: "David Rodriguez",
    authorBio: "E-commerce consultant and digital marketing expert with 10+ years helping businesses grow online.",
    publishDate: "2024-01-10",
    readTime: "5 min read",
    image: "/placeholder.svg?height=600&width=1200",
    tags: ["e-commerce", "customer trust", "online business", "digital marketing", "customer service"],
  },
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const post = blogPosts[params.id as keyof typeof blogPosts]

  if (!post) {
    return {
      title: "Blog Post Not Found - AbdeolahStore",
    }
  }

  return {
    title: `${post.title} | AbdeolahStore Blog`,
    description: post.excerpt,
    keywords: post.tags.join(", ") + ", AbdeolahStore blog",
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: "article",
      publishedTime: post.publishDate,
      authors: [post.author],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  }
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const post = blogPosts[params.id as keyof typeof blogPosts]

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <BlogPost post={post} />
        <RelatedPosts currentPostId={post.id} category={post.categorySlug} />
      </main>
      <Footer />
    </div>
  )
}

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((id) => ({
    id,
  }))
}
