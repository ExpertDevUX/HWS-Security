"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Lock, Bell, Shield, LogOut } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import ImageUpload from "@/components/image-upload"

export default function AccountPage() {
  const [userData, setUserData] = useState({
    name: "John Doe",
    email: "john@example.com",
    joinDate: "January 15, 2024",
    avatar: "JD",
    avatarImage: null as string | null,
  })
  const router = useRouter()

  const handleImageUpload = (file: File, preview: string) => {
    setUserData({
      ...userData,
      avatarImage: preview,
    })
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />

      <main className="flex-1 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-12 flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Account Settings</h1>
              <p className="text-muted-foreground">Manage your SecureVault account and preferences</p>
            </div>
            <button
              onClick={() => router.push("/admin/dashboard")}
              className="px-6 py-2 bg-accent text-accent-foreground hover:bg-accent/90 rounded-lg transition-colors font-medium"
            >
              Go to Dashboard
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="md:col-span-1">
              <Card className="p-6 bg-card border-border sticky top-24">
                <div className="flex flex-col items-center mb-6 pb-6 border-b border-border">
                  {userData.avatarImage ? (
                    <img
                      src={userData.avatarImage || "/placeholder.svg"}
                      alt={userData.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-accent mb-4"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-white font-bold text-xl mb-4">
                      {userData.avatar}
                    </div>
                  )}
                  <h3 className="font-semibold text-foreground text-center">{userData.name}</h3>
                  <p className="text-sm text-muted-foreground text-center">{userData.email}</p>
                </div>

                <nav className="space-y-2">
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-accent/10 text-accent font-medium">
                    <User className="w-5 h-5" />
                    Profile
                  </button>
                  <button
                    onClick={() => router.push("/admin/settings")}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted text-foreground transition-colors"
                  >
                    <Shield className="w-5 h-5" />
                    Security & OAuth
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted text-foreground transition-colors">
                    <Bell className="w-5 h-5" />
                    Notifications
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted text-foreground transition-colors">
                    <Shield className="w-5 h-5" />
                    Privacy
                  </button>
                </nav>

                <Button className="w-full mt-6 bg-red-600 text-white hover:bg-red-700 flex items-center justify-center gap-2">
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </Card>
            </div>

            {/* Main Content */}
            <div className="md:col-span-2 space-y-6">
              {/* Profile Section */}
              <Card className="p-8 bg-card border-border">
                <div className="flex items-center gap-3 mb-6">
                  <User className="w-6 h-6 text-accent" />
                  <h2 className="text-2xl font-bold text-foreground">Profile Information</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-3">Profile Avatar</label>
                    <ImageUpload onImageSelect={handleImageUpload} currentImage={userData.avatarImage || undefined} />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
                      <input
                        type="text"
                        defaultValue={userData.name}
                        className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Email Address</label>
                      <input
                        type="email"
                        defaultValue={userData.email}
                        className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Member Since</label>
                    <input
                      type="text"
                      defaultValue={userData.joinDate}
                      disabled
                      className="w-full px-4 py-2.5 rounded-lg border border-border bg-muted text-muted-foreground"
                    />
                  </div>
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Save Changes</Button>
                </div>
              </Card>

              {/* Password Section */}
              <Card className="p-8 bg-card border-border">
                <div className="flex items-center gap-3 mb-6">
                  <Lock className="w-6 h-6 text-accent" />
                  <h2 className="text-2xl font-bold text-foreground">Change Password</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Current Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">New Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Confirm Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Update Password</Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
