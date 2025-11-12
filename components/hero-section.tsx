import { ArrowRight, Lock, Calendar, User, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getLatestBlogPosts } from "@/lib/db"
import Link from "next/link"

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

export default async function HeroSection() {
  let latestPosts = []
  let featuredPost = null

  try {
    latestPosts = await getLatestBlogPosts(3)
    featuredPost = latestPosts[0] || null
  } catch (error) {
    console.error("Failed to fetch latest blog posts:", error)
  }

  return (
    <section className="relative bg-gradient-to-br from-primary to-primary/80 py-20 md:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -mr-48"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-6">
              <Lock className="w-5 h-5 text-accent" />
              <span className="text-accent font-semibold text-sm uppercase tracking-wide">Latest Security Insights</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Stay Ahead of Cyber Threats
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed">
              Explore in-depth security analysis, vulnerability reports, and expert insights to protect your organization
              from evolving cyber threats.
            </p>

            <div className="flex gap-4 flex-col sm:flex-row">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link href="/blog">
                  Explore Articles
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                asChild
              >
                <Link href="/admin/dashboard">Admin Panel</Link>
              </Button>
            </div>
          </div>

          {/* Featured Post */}
          {featuredPost && (
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/20">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-accent text-sm font-semibold uppercase tracking-wide">Featured Article</span>
              </div>
              
              <h2 className="text-2xl font-bold text-primary-foreground mb-4 leading-tight">
                {featuredPost.title}
              </h2>
              
              <p className="text-primary-foreground/80 mb-6 line-clamp-3">
                {featuredPost.meta_description || featuredPost.content?.substring(0, 150) + "..."}
              </p>
              
              <div className="flex items-center gap-4 text-sm text-primary-foreground/70 mb-6">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(featuredPost.created_at)}</span>
                </div>
                {featuredPost.author && (
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{featuredPost.author}</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{readingTime(featuredPost.content)} min read</span>
                </div>
              </div>
              
              <Button 
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-accent/90 w-full"
                asChild
              >
                <Link href={`/blog/${featuredPost.slug}`}>
                  Read Article
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
