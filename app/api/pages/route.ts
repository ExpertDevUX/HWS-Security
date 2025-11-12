import { NextRequest, NextResponse } from "next/server"
import { getPages, getPublishedPages, createPage, updatePage, deletePage, getPageBySlug } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const slug = searchParams.get("slug")
    const published = searchParams.get("published") === "true"

    if (slug) {
      const page = await getPageBySlug(slug)
      if (!page) {
        return NextResponse.json(
          { success: false, error: "Page not found" },
          { status: 404 }
        )
      }
      return NextResponse.json({ success: true, data: page })
    } else if (published) {
      const pages = await getPublishedPages()
      return NextResponse.json({ success: true, data: pages })
    } else {
      const pages = await getPages()
      return NextResponse.json({ success: true, data: pages })
    }
  } catch (error: any) {
    console.error("Error fetching pages:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch pages" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, slug, content, meta_description, meta_keywords, is_published, template } = body

    if (!title || !slug || !content) {
      return NextResponse.json(
        { success: false, error: "Title, slug, and content are required" },
        { status: 400 }
      )
    }

    // Validate slug format
    if (!/^[a-z0-9-]+$/.test(slug)) {
      return NextResponse.json(
        { success: false, error: "Slug must contain only lowercase letters, numbers, and hyphens" },
        { status: 400 }
      )
    }

    const page = await createPage({
      title,
      slug,
      content,
      meta_description,
      meta_keywords,
      is_published: is_published || false,
      template: template || "default",
    })
    
    // Auto-update menus if page is published (async, don't wait)
    if (is_published) {
      // Trigger menu update asynchronously
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/menus/auto-update`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "page",
          action: "create",
          data: page,
        }),
      }).catch(() => {}) // Silently fail
    }
    
    return NextResponse.json({ success: true, data: page }, { status: 201 })
  } catch (error: any) {
    console.error("Error creating page:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create page" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...pageData } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Page ID is required" },
        { status: 400 }
      )
    }

    // Validate slug format if provided
    if (pageData.slug && !/^[a-z0-9-]+$/.test(pageData.slug)) {
      return NextResponse.json(
        { success: false, error: "Slug must contain only lowercase letters, numbers, and hyphens" },
        { status: 400 }
      )
    }

    const page = await updatePage(id, pageData)
    
    // Auto-update menus if page is published (async, don't wait)
    if (pageData.is_published !== false && page) {
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/menus/auto-update`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "page",
          action: "update",
          data: page,
        }),
      }).catch(() => {}) // Silently fail
    }
    
    return NextResponse.json({ success: true, data: page })
  } catch (error: any) {
    console.error("Error updating page:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update page" },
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
        { success: false, error: "Page ID is required" },
        { status: 400 }
      )
    }

    await deletePage(id)
    
    // Auto-update menus to remove deleted page (async, don't wait)
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/menus/auto-update`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "page",
        action: "delete",
        data: { id },
      }),
    }).catch(() => {}) // Silently fail
    
    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("Error deleting page:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete page" },
      { status: 500 }
    )
  }
}

