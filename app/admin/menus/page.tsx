"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AdminSidebar from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Plus, Edit2, Trash2, GripVertical, Save, X } from "lucide-react"
import { toast } from "sonner"

interface MenuItem {
  id: string
  label: string
  url: string
  target?: "_blank" | "_self"
  children?: MenuItem[]
}

interface Menu {
  id: string
  name: string
  location: "header" | "footer" | "top"
  items: MenuItem[]
  created_at: string
  updated_at: string
}

export default function MenusPage() {
  const router = useRouter()
  const [menus, setMenus] = useState<Menu[]>([])
  const [loading, setLoading] = useState(true)
  const [editingMenu, setEditingMenu] = useState<Menu | null>(null)
  const [showAddMenu, setShowAddMenu] = useState(false)
  const [newMenuName, setNewMenuName] = useState("")
  const [newMenuLocation, setNewMenuLocation] = useState<"header" | "footer" | "top">("header")

  useEffect(() => {
    fetchMenus()
  }, [])

  const fetchMenus = async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/menus")
      const data = await res.json()
      
      if (data.success) {
        setMenus(data.data || [])
      } else {
        toast.error(data.error || "Failed to fetch menus")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to fetch menus")
    } finally {
      setLoading(false)
    }
  }

  const handleCreateMenu = async () => {
    if (!newMenuName.trim()) {
      toast.error("Menu name is required")
      return
    }

    try {
      const res = await fetch("/api/menus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newMenuName,
          location: newMenuLocation,
          items: [],
        }),
      })

      const data = await res.json()
      
      if (data.success) {
        toast.success("Menu created successfully!")
        setNewMenuName("")
        setShowAddMenu(false)
        await fetchMenus()
      } else {
        toast.error(data.error || "Failed to create menu")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to create menu")
    }
  }

  const handleUpdateMenu = async (menu: Menu) => {
    try {
      const res = await fetch("/api/menus", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: menu.id,
          name: menu.name,
          location: menu.location,
          items: menu.items,
        }),
      })

      const data = await res.json()
      
      if (data.success) {
        toast.success("Menu updated successfully!")
        setEditingMenu(null)
        await fetchMenus()
      } else {
        toast.error(data.error || "Failed to update menu")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to update menu")
    }
  }

  const handleDeleteMenu = async (id: string) => {
    if (!confirm("Are you sure you want to delete this menu?")) {
      return
    }

    try {
      const res = await fetch(`/api/menus?id=${id}`, {
        method: "DELETE",
      })

      const data = await res.json()
      
      if (data.success) {
        toast.success("Menu deleted successfully!")
        await fetchMenus()
      } else {
        toast.error(data.error || "Failed to delete menu")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to delete menu")
    }
  }

  const addMenuItem = (menu: Menu) => {
    const newItem: MenuItem = {
      id: `item-${Date.now()}`,
      label: "New Item",
      url: "#",
      target: "_self",
    }
    const updatedMenu = {
      ...menu,
      items: [...menu.items, newItem],
    }
    setEditingMenu(updatedMenu)
  }

  const updateMenuItem = (menu: Menu, itemId: string, updates: Partial<MenuItem>) => {
    const updatedItems = menu.items.map((item) =>
      item.id === itemId ? { ...item, ...updates } : item
    )
    setEditingMenu({ ...menu, items: updatedItems })
  }

  const removeMenuItem = (menu: Menu, itemId: string) => {
    const updatedItems = menu.items.filter((item) => item.id !== itemId)
    setEditingMenu({ ...menu, items: updatedItems })
  }

  const getLocationColor = (location: string) => {
    switch (location) {
      case "header":
        return "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
      case "footer":
        return "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
      case "top":
        return "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200"
      default:
        return "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />

      <main className="flex-1 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex items-center gap-4">
            <button onClick={() => router.back()} className="p-2 hover:bg-muted rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-foreground mb-2">Menu Management</h1>
              <p className="text-muted-foreground">Manage navigation menus for header, footer, and top locations</p>
            </div>
            <Button
              onClick={() => setShowAddMenu(true)}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Menu
            </Button>
          </div>

          <div className="flex gap-6">
            <AdminSidebar activeTab="menus" setActiveTab={() => {}} />

            <div className="flex-1 space-y-6">
              {/* Add Menu Form */}
              {showAddMenu && (
                <Card className="p-6 bg-card border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Create New Menu</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Menu Name</label>
                      <input
                        type="text"
                        value={newMenuName}
                        onChange={(e) => setNewMenuName(e.target.value)}
                        placeholder="Main Navigation"
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Location</label>
                      <select
                        value={newMenuLocation}
                        onChange={(e) => setNewMenuLocation(e.target.value as "header" | "footer" | "top")}
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        <option value="header">Header</option>
                        <option value="footer">Footer</option>
                        <option value="top">Top Menu</option>
                      </select>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleCreateMenu} className="bg-accent text-accent-foreground hover:bg-accent/90">
                        Create Menu
                      </Button>
                      <Button
                        onClick={() => {
                          setShowAddMenu(false)
                          setNewMenuName("")
                        }}
                        variant="outline"
                        className="border-border text-foreground hover:bg-muted"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </Card>
              )}

              {/* Menus List */}
              {loading ? (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">Loading menus...</p>
                </Card>
              ) : menus.length === 0 ? (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">No menus found. Create your first menu to get started.</p>
                </Card>
              ) : (
                menus.map((menu) => (
                  <Card key={menu.id} className="p-6 bg-card border-border">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold text-foreground">{menu.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLocationColor(menu.location)}`}>
                          {menu.location}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        {editingMenu?.id === menu.id ? (
                          <>
                            <Button
                              onClick={() => handleUpdateMenu(editingMenu)}
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <Save className="w-4 h-4 mr-2" /> Save
                            </Button>
                            <Button
                              onClick={() => setEditingMenu(null)}
                              size="sm"
                              variant="outline"
                            >
                              <X className="w-4 h-4 mr-2" /> Cancel
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button
                              onClick={() => setEditingMenu(menu)}
                              size="sm"
                              variant="outline"
                            >
                              <Edit2 className="w-4 h-4 mr-2" /> Edit
                            </Button>
                            <Button
                              onClick={() => handleDeleteMenu(menu.id)}
                              size="sm"
                              variant="outline"
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4 mr-2" /> Delete
                            </Button>
                          </>
                        )}
                      </div>
                    </div>

                    {editingMenu?.id === menu.id ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-foreground">Menu Items</h4>
                          <Button
                            onClick={() => addMenuItem(editingMenu)}
                            size="sm"
                            variant="outline"
                          >
                            <Plus className="w-4 h-4 mr-2" /> Add Item
                          </Button>
                        </div>
                        {editingMenu.items.length === 0 ? (
                          <p className="text-sm text-muted-foreground">No items yet. Add your first menu item.</p>
                        ) : (
                          editingMenu.items.map((item) => (
                            <div key={item.id} className="flex items-center gap-3 p-3 border border-border rounded-lg">
                              <GripVertical className="w-5 h-5 text-muted-foreground" />
                              <input
                                type="text"
                                value={item.label}
                                onChange={(e) => updateMenuItem(editingMenu, item.id, { label: e.target.value })}
                                placeholder="Label"
                                className="flex-1 px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                              />
                              <input
                                type="text"
                                value={item.url}
                                onChange={(e) => updateMenuItem(editingMenu, item.id, { url: e.target.value })}
                                placeholder="URL"
                                className="flex-1 px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                              />
                              <select
                                value={item.target || "_self"}
                                onChange={(e) => updateMenuItem(editingMenu, item.id, { target: e.target.value as "_self" | "_blank" })}
                                className="px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                              >
                                <option value="_self">Same Window</option>
                                <option value="_blank">New Window</option>
                              </select>
                              <Button
                                onClick={() => removeMenuItem(editingMenu, item.id)}
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          ))
                        )}
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Menu Items ({menu.items.length})</p>
                        {menu.items.length === 0 ? (
                          <p className="text-sm text-muted-foreground italic">No items in this menu</p>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {menu.items.map((item) => (
                              <span
                                key={item.id}
                                className="px-3 py-1 rounded bg-muted text-foreground text-sm"
                              >
                                {item.label} → {item.url}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

