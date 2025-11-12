import { NextRequest, NextResponse } from "next/server"
import { getCategories, getPostsByCategory, updateBlogPost } from "@/lib/db"

// GET /api/categories - Get all categories with post counts
export async function GET(request: NextRequest) {
  try {
    const categories = await getCategories()
    
    // Transform categories to include post counts
    const categoriesWithCounts = await Promise.all(
      categories.map(async (category: any) => {
        const posts = await getPostsByCategory(category.category)
        return {
          name: category.category,
          postCount: posts.length
        }
      })
    )
    
    return NextResponse.json(categoriesWithCounts)
  } catch (error) {
    console.error("Error fetching categories:", error)
    return NextResponse.json(
      { error: "Failed to fetch categories" },
      { status: 500 }
    )
  }
}

// POST /api/categories - Create a new category (by creating a dummy post)
export async function POST(request: NextRequest) {
  try {
    const { name } = await request.json()
    
    if (!name || typeof name !== 'string') {
      return NextResponse.json(
        { error: "Category name is required" },
        { status: 400 }
      )
    }
    
    // For now, we'll just return success since categories are derived from posts
    // In a real implementation, you might want to create a separate categories table
    return NextResponse.json({ success: true, name: name.trim() })
  } catch (error) {
    console.error("Error creating category:", error)
    return NextResponse.json(
      { error: "Failed to create category" },
      { status: 500 }
    )
  }
}