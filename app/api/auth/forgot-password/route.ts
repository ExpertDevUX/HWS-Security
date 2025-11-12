import { NextRequest, NextResponse } from "next/server"
import { getUserByEmail, updateUser } from "@/lib/db"
import crypto from "crypto"

// In-memory store for reset tokens (in production, use Redis or database)
const resetTokens = new Map<string, { userId: string; expires: number }>()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    if (!email) {
      return NextResponse.json(
        { success: false, error: "Email is required" },
        { status: 400 }
      )
    }

    // Check if user exists
    const user = await getUserByEmail(email)
    if (!user) {
      // Don't reveal whether user exists for security
      return NextResponse.json({
        success: true,
        message: "If an account exists, a reset link has been sent to your email.",
      })
    }

    // Generate reset token
    const token = crypto.randomBytes(32).toString("hex")
    const expires = Date.now() + 3600000 // 1 hour from now

    // Store token (in production, store in database)
    resetTokens.set(token, { userId: user.id, expires })

    // In a real application, you would send an email here
    // For demo purposes, we'll log the reset link
    console.log(`[PASSWORD RESET] Reset link for ${email}:`)
    console.log(`http://localhost:3001/reset-password?token=${token}`)

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({
      success: true,
      message: "If an account exists, a reset link has been sent to your email.",
    })
  } catch (error: any) {
    console.error("Error in forgot password:", error)
    return NextResponse.json(
      { success: false, error: "Failed to process password reset request" },
      { status: 500 }
    )
  }
}

// Helper function to validate reset token
export function validateResetToken(token: string): string | null {
  const tokenData = resetTokens.get(token)
  
  if (!tokenData) {
    return null
  }

  if (Date.now() > tokenData.expires) {
    resetTokens.delete(token)
    return null
  }

  return tokenData.userId
}

// Helper function to consume reset token
export function consumeResetToken(token: string): string | null {
  const userId = validateResetToken(token)
  if (userId) {
    resetTokens.delete(token)
  }
  return userId
}