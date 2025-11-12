"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { signIn, signOut } from "next-auth/react"

export interface User {
  id: string
  email: string
  name: string
  isAdmin: boolean
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isLoggedIn: boolean
  signInWithGoogle: () => Promise<void>
  signInWithGitHub: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Demo credentials
const DEMO_ADMIN = {
  email: "admin@blog.com",
  password: "admin123",
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.log("[v0] Failed to parse stored user")
        localStorage.removeItem("user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (email === DEMO_ADMIN.email && password === DEMO_ADMIN.password) {
      const newUser: User = {
        id: "admin-001",
        email: DEMO_ADMIN.email,
        name: "Admin User",
        isAdmin: true,
      }
      setUser(newUser)
      localStorage.setItem("user", JSON.stringify(newUser))
      setIsLoading(false)
      return
    }

    setIsLoading(false)
    throw new Error("Invalid credentials. Try: admin@blog.com / admin123")
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
    signOut() // Sign out from NextAuth as well
  }

  const signInWithGoogle = async () => {
    try {
      await signIn("google", { callbackUrl: "/admin/dashboard" })
    } catch (error) {
      console.error("Google sign-in error:", error)
      throw new Error("Failed to sign in with Google")
    }
  }

  const signInWithGitHub = async () => {
    try {
      await signIn("github", { callbackUrl: "/admin/dashboard" })
    } catch (error) {
      console.error("GitHub sign-in error:", error)
      throw new Error("Failed to sign in with GitHub")
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        isLoggedIn: !!user,
        signInWithGoogle,
        signInWithGitHub,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
