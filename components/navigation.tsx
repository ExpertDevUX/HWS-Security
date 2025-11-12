"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Menu, X, Shield, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { DynamicMenu, DynamicMobileMenu } from "@/components/dynamic-menu"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { isLoggedIn, logout, user } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    setIsOpen(false)
    router.push("/")
  }

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-card via-card to-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="p-2 bg-accent rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">SecureVault</span>
          </Link>

          {/* Desktop Menu - Dynamic */}
          <div className="hidden md:flex gap-1">
            <DynamicMenu location="header" />
          </div>

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <>
                <Link href="/account">
                  <Button variant="outline" className="border-border hover:bg-muted bg-transparent">
                    My Account
                  </Button>
                </Link>
                <Button
                  onClick={handleLogout}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/sign-in">
                  <Button variant="outline" className="border-border hover:bg-muted bg-transparent">
                    Sign In
                  </Button>
                </Link>
                <Link href="/sign-up">
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Sign Up</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-6 border-t border-border space-y-4">
            <DynamicMobileMenu location="header" />
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              {isLoggedIn ? (
                <>
                  <Link href="/account">
                    <Button variant="outline" className="w-full border-border hover:bg-muted bg-transparent">
                      My Account
                    </Button>
                  </Link>
                  <Button
                    onClick={handleLogout}
                    className="w-full bg-accent text-accent-foreground flex items-center justify-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/sign-in">
                    <Button variant="outline" className="w-full border-border hover:bg-muted bg-transparent">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/sign-up">
                    <Button className="w-full bg-accent text-accent-foreground">Sign Up</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
