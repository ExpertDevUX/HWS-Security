import { NextRequest, NextResponse } from "next/server"
import { updateUser } from "@/lib/db"
import { consumeResetToken } from "../forgot-password/route"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { token, password } = body

    if (!token || !password) {
      return NextResponse.json(
        { success: false, error: "Token and password are required" },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: "Password must be at least 6 characters long" },
        { status: 400 }
      )
    }

    // Validate and consume the reset token
    const userId = consumeResetToken(token)
    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Invalid or expired reset token" },
        { status: 400 }
      )
    }

    // Update user password (in a real app, you'd hash this)
    // For demo purposes, we'll store it in raw_json
    await updateUser(userId, {
      raw_json: {
        password: password, // In production, hash this!
        lastPasswordReset: new Date().toISOString(),
      },
    })

    return NextResponse.json({
      success: true,
      message: "Password reset successful. You can now sign in with your new password.",
    })
  } catch (error: any) {
    console.error("Error in reset password:", error)
    return NextResponse.json(
      { success: false, error: "Failed to reset password" },
      { status: 500 }
    )
  }
}