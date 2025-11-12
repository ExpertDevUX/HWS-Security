import { getBlogPostBySlug, getPublishedBlogPosts } from "@/lib/db"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import BackToTopButton from "@/components/back-to-top-button"
import PostNavigation from "@/components/post-navigation"
import AuthorSocial from "@/components/author-social"
import { ArrowLeft, Clock, User, Calendar, Share2, Tag, Search, MessageCircle, Heart } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { notFound } from "next/navigation"

export async function generateStaticParams() {
  try {
    const posts = await getPublishedBlogPosts()
    return posts.map((post: any) => ({
      slug: post.slug || post.id,
    }))
  } catch {
    return []
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  try {
    const post = await getBlogPostBySlug(slug)

    if (!post || post.status !== "Published") {
      notFound()
    }

    const formatDate = (dateString: string) => {
      if (!dateString) return "N/A"
      try {
        const date = new Date(dateString)
        return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
      } catch {
        return dateString
      }
    }

    const readingTime = (content: string) => {
      const wordsPerMinute = 200
      const words = content.split(' ').length
      return Math.ceil(words / wordsPerMinute)
    }

    // Get all published posts for navigation
    const allPosts = await getPublishedBlogPosts()
    const currentIndex = allPosts.findIndex((p: any) => (p.slug || p.id) === slug)
    const previousPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null
    const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null

    // Extract unique categories and tags from all posts for sidebar
    const categories = [...new Set(allPosts.map((p: any) => p.category).filter(Boolean))]
    const tags = [...new Set(allPosts.flatMap((p: any) => p.tags || []))]

    // Get related posts
    const relatedPosts = allPosts
      .filter((p: any) => p.category === post.category && (p.slug || p.id) !== params.slug)
      .slice(0, 3)

    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Navigation />

        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Back Button */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Blog</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                {/* Featured Image */}
                {post.image && (
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-96 object-cover rounded-xl mb-8 shadow-lg"
                  />
                )}

                {/* Post Header */}
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-block px-4 py-2 bg-accent/10 text-accent text-sm font-semibold rounded-full">
                      {post.category}
                    </span>
                  </div>

                  <h1 className="text-4xl font-bold text-foreground mb-4 text-pretty">{post.title}</h1>

                  {/* Post Metadata */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground pb-6 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(post.created_at)}</span>
                  </div>
                  {post.author && (
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{readingTime(post.content)} min read</span>
                  </div>
                  {post.views !== undefined && (
                    <div className="flex items-center gap-2">
                      <span>{post.views} views</span>
                    </div>
                  )}
                </div>

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {post.tags.map((tag: string, index: number) => (
                      <Badge key={index} variant="secondary">
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
                </div>

                {/* Post Content */}
                <article className="prose prose-invert max-w-none mb-12 leading-relaxed">
                  <div
                    className="text-foreground"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  />
                </article>

                <Separator className="my-8" />

                {/* Comments Section */}
                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    Comments
                  </h3>
                  <div className="bg-muted rounded-lg p-6 text-center">
                    <p className="text-muted-foreground mb-4">Comments are disabled for this post.</p>
                    <Button variant="outline" size="sm">
                      Enable Comments
                    </Button>
                  </div>
                </div>

                {/* Previous/Next Post Navigation */}
                {(previousPost || nextPost) && (
                  <PostNavigation
                    previousPost={previousPost ? { id: previousPost.slug || previousPost.id, title: previousPost.title } : undefined}
                    nextPost={nextPost ? { id: nextPost.slug || nextPost.id, title: nextPost.title } : undefined}
                  />
                )}

                {/* Share Section */}
                <Card className="p-6 bg-muted/50 border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">Share this article</h3>
                      <p className="text-sm text-muted-foreground">Help others discover this content</p>
                    </div>
                    <Button variant="outline" size="icon">
                      <Share2 className="w-5 h-5" />
                    </Button>
                  </div>
                </Card>

                {/* Author Bio */}
                {post.author && (
                  <Card className="p-6 mt-8 bg-accent/5 border-accent/20">
                    <AuthorSocial
                      authorName={post.author}
                      authorBio={`Author of "${post.title}"`}
                      socialLinks={{
                        github: "#",
                        linkedin: "#",
                        twitter: "#",
                        email: "#",
                      }}
                    />
                  </Card>
                )}
              </div>

              {/* Enhanced Sidebar */}
              <div className="space-y-6">
                {/* Search */}
                <Card className="p-4">
                  <h3 className="font-semibold mb-3">Search Posts</h3>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Search posts..."
                      className="flex-1"
                    />
                    <Button size="sm">
                      <Search className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>

                {/* Author Info */}
                <Card className="p-4">
                  <h3 className="font-semibold mb-3">About the Author</h3>
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar>
                      <AvatarImage src={post.author_avatar || "/placeholder-avatar.jpg"} />
                      <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{post.author}</p>
                      <p className="text-sm text-muted-foreground">Content Writer</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Passionate writer sharing insights and experiences through engaging blog posts.
                  </p>
                </Card>

                {/* Categories */}
                <Card className="p-4">
                  <h3 className="font-semibold mb-3">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((category: string) => (
                      <Button
                        key={category}
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start"
                        asChild
                      >
                        <Link href={`/blog?category=${category}`}>
                          {category}
                        </Link>
                      </Button>
                    ))}
                  </div>
                </Card>

                {/* Popular Tags */}
                <Card className="p-4">
                  <h3 className="font-semibold mb-3">Popular Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {tags.slice(0, 8).map((tag: string) => (
                      <Button
                        key={tag}
                        variant="outline"
                        size="sm"
                        asChild
                      >
                        <Link href={`/blog?tag=${tag}`}>
                          {tag}
                        </Link>
                      </Button>
                    ))}
                  </div>
                </Card>

                {/* Related Posts */}
                {relatedPosts.length > 0 && (
                  <Card className="p-4">
                    <h3 className="font-semibold mb-3">Related Posts</h3>
                    <div className="space-y-3">
                      {relatedPosts.map((relatedPost: any) => (
                        <div key={relatedPost.id} className="group">
                          <Link 
                            href={`/blog/${relatedPost.slug || relatedPost.id}`}
                            className="text-sm font-medium text-foreground hover:text-accent line-clamp-2"
                          >
                            {relatedPost.title}
                          </Link>
                          <p className="text-xs text-muted-foreground mt-1">
                            {formatDate(relatedPost.created_at)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}

                {/* Widget: Newsletter */}
                <Card className="p-4">
                  <h3 className="font-semibold mb-3">Newsletter</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Subscribe to get the latest posts delivered to your inbox.
                  </p>
                  <Input
                    placeholder="Enter your email"
                    className="mb-2"
                  />
                  <Button className="w-full" size="sm">
                    Subscribe
                  </Button>
                </Card>
              </div>
            </div>
          </div>
        </main>

        <Footer />
        <BackToTopButton />
      </div>
    )
  } catch (error) {
    console.error("Error loading blog post:", error)
    notFound()
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  try {
    const post = await getBlogPostBySlug(params.slug)

    if (!post || post.status !== "Published") {
      return {
        title: "Post Not Found",
      }
    }

    return {
      title: post.title,
      description: post.meta_description || post.title,
      keywords: post.meta_keywords,
    }
  } catch {
    return {
      title: "Post Not Found",
    }
  }
}

