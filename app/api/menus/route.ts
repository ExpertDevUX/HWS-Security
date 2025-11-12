import { NextRequest, NextResponse } from "next/server"
import { getMenus, createMenu, updateMenu, deleteMenu, getMenuByLocation } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const location = searchParams.get("location") as "header" | "footer" | "top" | null

    if (location) {
      const menu = await getMenuByLocation(location)
      return NextResponse.json({ success: true, data: menu })
    }

    const menus = await getMenus()
    return NextResponse.json({ success: true, data: menus })
  } catch (error: any) {
    console.error("Error fetching menus:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch menus" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, location, items } = body

    if (!name || !location) {
      return NextResponse.json(
        { success: false, error: "Name and location are required" },
        { status: 400 }
      )
    }

    if (!["header", "footer", "top"].includes(location)) {
      return NextResponse.json(
        { success: false, error: "Location must be header, footer, or top" },
        { status: 400 }
      )
    }

    const menu = await createMenu({ name, location, items: items || [] })
    return NextResponse.json({ success: true, data: menu }, { status: 201 })
  } catch (error: any) {
    console.error("Error creating menu:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create menu" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...menuData } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Menu ID is required" },
        { status: 400 }
      )
    }

    const menu = await updateMenu(id, menuData)
    return NextResponse.json({ success: true, data: menu })
  } catch (error: any) {
    console.error("Error updating menu:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update menu" },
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
        { success: false, error: "Menu ID is required" },
        { status: 400 }
      )
    }

    await deleteMenu(id)
    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("Error deleting menu:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete menu" },
      { status: 500 }
    )
  }
}

