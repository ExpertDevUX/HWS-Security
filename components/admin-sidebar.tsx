"use client"

import { Card } from "@/components/ui/card"
import { BarChart3, FileText, Settings, Palette, LogOut, Plus, PaletteIcon, Code, Users, Wand2, Menu, Layout, Blocks, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"

interface AdminSidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function AdminSidebar({ activeTab, setActiveTab }: AdminSidebarProps) {
  const { logout } = useAuth()
  const router = useRouter()

  const menuItems = [
    { id: "overview", label: "Overview", icon: BarChart3, href: "/admin/dashboard?tab=overview" },
    { id: "blogs", label: "Blog Posts", icon: FileText, href: "/admin/dashboard?tab=blogs" },
    { id: "categories", label: "Categories", icon: Tag, href: "/admin/categories" },
    { id: "pages", label: "Pages", icon: Layout, href: "/admin/pages" },
    { id: "builder", label: "Page Builder", icon: Blocks, href: "/admin/builder" },
    { id: "menus", label: "Menus", icon: Menu, href: "/admin/menus" },
    { id: "templates", label: "Templates", icon: Settings, href: "/admin/templates" },
    { id: "customize", label: "Customize", icon: Wand2, href: "/admin/customize" },
    { id: "colors", label: "Colors & Design", icon: Palette, href: "/admin/dashboard?tab=colors" },
    { id: "themes", label: "Themes", icon: PaletteIcon, href: "/admin/dashboard?tab=themes" },
    { id: "css", label: "Custom CSS", icon: Code, href: "/admin/dashboard?tab=css" },
    { id: "users", label: "User Management", icon: Users, href: "/admin/users" },
    { id: "settings", label: "Settings", icon: Settings, href: "/admin/settings" },
  ]

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="w-64 flex-shrink-0">
      <Card className="p-4 bg-card border-border sticky top-24 h-fit">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.id} href={item.href || "#"}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === item.id ? "bg-accent/10 text-accent font-medium" : "text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              </Link>
            )
          })}
        </nav>

        {/* New Post Button */}
        <Link href="/admin/blog-editor">
          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 mt-4 flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" />
            New Post
          </Button>
        </Link>

        <div className="border-t border-border mt-4 pt-4">
          <Button
            onClick={handleLogout}
            className="w-full bg-red-600 text-white hover:bg-red-700 flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </Card>
    </div>
  )
}
