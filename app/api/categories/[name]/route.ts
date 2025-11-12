import { NextRequest, NextResponse } from "next/server"
import { getPostsByCategory, updateBlogPost } from "@/lib/db"

// PUT /api/categories/[name] - Rename a category
export async function PUT(
  request: NextRequest,
  { params }: { params: { name: string } }
) {
  try {
    const { newName } = await request.json()
    const oldName = decodeURIComponent(params.name)
    
    if (!newName || typeof newName !== 'string') {
      return NextResponse.json(
        { error: "New category name is required" },
        { status: 400 }
      )
    }
    
    // Get all posts with the old category
    const posts = await getPostsByCategory(oldName)
    
    // Update each post to use the new category name
    for (const post of posts) {
      await updateBlogPost(post.id, { category: newName.trim() })
    }
    
    return NextResponse.json({ success: true, oldName, newName: newName.trim() })
  } catch (error) {
    console.error("Error updating category:", error)
    return NextResponse.json(
      { error: "Failed to update category" },
      { status: 500 }
    )
  }
}

// DELETE /api/categories/[name] - Delete a category (set posts to no category)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { name: string } }
) {
  try {
    const categoryName = decodeURIComponent(params.name)
    
    // Get all posts with this category
    const posts = await getPostsByCategory(categoryName)
    
    // Set category to null/empty for all posts in this category
    for (const post of posts) {
      await updateBlogPost(post.id, { category: "" })
    }
    
    return NextResponse.json({ success: true, deletedCategory: categoryName })
  } catch (error) {
    console.error("Error deleting category:", error)
    return NextResponse.json(
      { error: "Failed to delete category" },
      { status: 500 }
    )
  }
}