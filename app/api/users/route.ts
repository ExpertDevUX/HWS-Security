import { NextRequest, NextResponse } from "next/server"
import { getUsers, createUser, updateUser, deleteUser } from "@/lib/db"

export async function GET() {
  try {
    const users = await getUsers()
    return NextResponse.json({ success: true, data: users })
  } catch (error: any) {
    console.error("Error fetching users:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch users" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name, raw_json } = body

    if (!email || !name) {
      return NextResponse.json(
        { success: false, error: "Email and name are required" },
        { status: 400 }
      )
    }

    const user = await createUser({ email, name, raw_json })
    return NextResponse.json({ success: true, data: user }, { status: 201 })
  } catch (error: any) {
    console.error("Error creating user:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create user" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...userData } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: "User ID is required" },
        { status: 400 }
      )
    }

    const user = await updateUser(id, userData)
    return NextResponse.json({ success: true, data: user })
  } catch (error: any) {
    console.error("Error updating user:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update user" },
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
        { success: false, error: "User ID is required" },
        { status: 400 }
      )
    }

    await deleteUser(id)
    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("Error deleting user:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete user" },
      { status: 500 }
    )
  }
}

