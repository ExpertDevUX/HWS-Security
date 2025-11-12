import { getPublishedBlogPosts } from "@/lib/db"

export async function GET() {
  try {
    const posts = await getPublishedBlogPosts()
    return Response.json({ 
      success: true, 
      postCount: posts.length,
      posts: posts.slice(0, 3) // Return first 3 posts for testing
    })
  } catch (error) {
    console.error("Database test error:", error)
    return Response.json({ 
      success: false, 
      error: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 })
  }
}