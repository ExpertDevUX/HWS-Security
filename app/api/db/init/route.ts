import { NextResponse } from "next/server"
import { initializeDatabase } from "@/lib/db"

export async function POST() {
  try {
    await initializeDatabase()
    return NextResponse.json({ 
      success: true, 
      message: "Database initialized successfully" 
    })
  } catch (error: any) {
    console.error("Error initializing database:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to initialize database" },
      { status: 500 }
    )
  }
}

