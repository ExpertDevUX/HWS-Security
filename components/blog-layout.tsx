import { getPublishedBlogPosts } from "@/lib/db"
import BlogCard from "./blog-card"
import Sidebar from "./sidebar"

function formatDate(dateString: string) {
  if (!dateString) return "N/A"
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
  } catch {
    return dateString
  }
}

function readingTime(content: string) {
  const wordsPerMinute = 200
  const words = content?.split(' ').length || 0
  return Math.ceil(words / wordsPerMinute)
}

export default async function BlogLayout() {
  let blogPosts = []
  let categories = ["All"]

  try {
    blogPosts = await getPublishedBlogPosts()
    
    // Extract unique categories from posts
    const uniqueCategories = [...new Set(blogPosts.map((post: any) => post.category).filter(Boolean))]
    categories = ["All", ...uniqueCategories]
  } catch (error) {
    console.error("Failed to fetch blog posts:", error)
  }

  // Transform database posts to match the expected format
  const transformedPosts = blogPosts.map((post: any) => ({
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
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Blog Posts Grid */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {transformedPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          {transformedPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No articles found. Check back soon for new content!</p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <Sidebar />
        </div>
      </div>
    </section>
  )
}
