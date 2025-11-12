import { NextRequest, NextResponse } from "next/server"
import { getBlogPosts, createBlogPost, updateBlogPost, deleteBlogPost, getBlogPostById } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")
    const slug = searchParams.get("slug")

    if (id) {
      const post = await getBlogPostById(id)
      if (!post) {
        return NextResponse.json(
          { success: false, error: "Post not found" },
          { status: 404 }
        )
      }
      return NextResponse.json({ success: true, data: post })
    }

    if (slug) {
      // For slug-based lookup, we'll need to add a slug field to blog_posts
      const posts = await getBlogPosts()
      const post = posts.find((p: any) => p.slug === slug)
      if (!post) {
        return NextResponse.json(
          { success: false, error: "Post not found" },
          { status: 404 }
        )
      }
      return NextResponse.json({ success: true, data: post })
    }

    const posts = await getBlogPosts()
    return NextResponse.json({ success: true, data: posts })
  } catch (error: any) {
    console.error("Error fetching posts:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch posts" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, content, category, status, image, author, slug, meta_description, meta_keywords } = body

    if (!title || !content || !category || !author) {
      return NextResponse.json(
        { success: false, error: "Title, content, category, and author are required" },
        { status: 400 }
      )
    }

    const post = await createBlogPost({
      title,
      content,
      category,
      status: status || "Draft",
      image,
      author,
      slug,
      meta_description,
      meta_keywords,
    })
    
    // Auto-update menus if post is published (async, don't wait)
    if (status === "Published") {
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/menus/auto-update`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "post",
          action: "create",
          data: post,
        }),
      }).catch(() => {}) // Silently fail
    }
    
    return NextResponse.json({ success: true, data: post }, { status: 201 })
  } catch (error: any) {
    console.error("Error creating post:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create post" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...postData } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Post ID is required" },
        { status: 400 }
      )
    }

    const post = await updateBlogPost(id, postData)
    
    // Auto-update menus if post is published (async, don't wait)
    if ((postData.status === "Published" || (post && post.status === "Published")) && post) {
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/menus/auto-update`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "post",
          action: "update",
          data: post,
        }),
      }).catch(() => {}) // Silently fail
    }
    
    return NextResponse.json({ success: true, data: post })
  } catch (error: any) {
    console.error("Error updating post:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update post" },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Post ID is required" },
        { status: 400 }
      )
    }

    await deleteBlogPost(id)
    
    // Auto-update menus to remove deleted post (async, don't wait)
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/menus/auto-update`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "post",
        action: "delete",
        data: { id },
      }),
    }).catch(() => {}) // Silently fail
    
    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("Error deleting post:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete post" },
      { status: 500 }
    )
  }
}
