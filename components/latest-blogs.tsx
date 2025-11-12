import { getLatestBlogPosts } from "@/lib/db"
import BlogCard from "./blog-card"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

function readingTime(content: string) {
  const wordsPerMinute = 200
  const words = content?.split(' ').length || 0
  return Math.ceil(words / wordsPerMinute)
}

export default async function LatestBlogs() {
  let latestPosts = []

  try {
    latestPosts = await getLatestBlogPosts(6)
  } catch (error) {
    console.error("Failed to fetch latest blog posts:", error)
  }

  // Transform database posts to match the expected format
  const transformedPosts = latestPosts.map((post: any) => ({
    id: post.id,
    title: post.title,
    excerpt: post.meta_description || post.content?.substring(0, 150) + "...",
    category: post.category,
    date: post.created_at,
    author: post.author,
    readTime: readingTime(post.content),
    image: post.image,
    featured: post.featured || false,
    slug: post.slug,
  }))

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Latest Security Articles</h2>
            <p className="text-muted-foreground">
              Stay informed with our most recent cybersecurity insights and analysis
            </p>
          </div>
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors font-medium"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Blog Posts Grid */}
        {transformedPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {transformedPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-4">No articles found.</p>
            <p className="text-muted-foreground">Check back soon for new security insights!</p>
          </div>
        )}
      </div>
    </section>
  )
}