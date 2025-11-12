import { NextRequest, NextResponse } from "next/server"
import { getMenus, updateMenu } from "@/lib/db"

// Auto-update menus when pages or posts are created/updated
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, action, data } = body // type: 'page' | 'post', action: 'create' | 'update' | 'delete', data: page/post data

    if (!type || !action || !data) {
      return NextResponse.json(
        { success: false, error: "Type, action, and data are required" },
        { status: 400 }
      )
    }

    // Get all menus
    const menus = await getMenus()
    
    // Update menus that might reference this page/post
    for (const menu of menus) {
      let updated = false
      const updatedItems = (menu.items || []).map((item: any) => {
        // Check if this menu item points to the updated page/post
        const itemUrl = item.url || ""
        const expectedUrl = type === "page" 
          ? `/${data.slug || data.id}` 
          : `/blog/${data.slug || data.id}`
        
        if (action === "delete" && (itemUrl === expectedUrl || itemUrl.includes(data.id))) {
          updated = true
          return null // Remove this item
        }
        
        if ((action === "create" || action === "update") && (itemUrl === expectedUrl || itemUrl.includes(data.id))) {
          updated = true
          return {
            ...item,
            label: data.title || item.label,
            url: expectedUrl,
          }
        }
        
        return item
      }).filter((item: any) => item !== null) // Remove deleted items
      
      if (updated) {
        await updateMenu(menu.id, { items: updatedItems })
      }
    }

    return NextResponse.json({ success: true, message: "Menus updated" })
  } catch (error: any) {
    console.error("Error auto-updating menus:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update menus" },
      { status: 500 }
    )
  }
}

