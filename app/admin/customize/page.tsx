"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AdminSidebar from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Plus, Trash2, GripVertical } from "lucide-react"
import { useThemeCustomizeStore } from "@/lib/theme-customize-store"

export default function CustomizePage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("themes")
  const {
    themes,
    selectedTheme,
    setSelectedTheme,
    updateTheme,
    addTheme,
    deleteTheme,
    menuItems,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    sidebarWidgets,
    addSidebarWidget,
    updateSidebarWidget,
    deleteSidebarWidget,
  } = useThemeCustomizeStore()

  const [newMenuLabel, setNewMenuLabel] = useState("")
  const [newMenuUrl, setNewMenuUrl] = useState("")

  const handleAddMenuItem = () => {
    if (newMenuLabel && newMenuUrl) {
      addMenuItem({
        id: Date.now().toString(),
        label: newMenuLabel,
        url: newMenuUrl,
        order: menuItems.length,
      })
      setNewMenuLabel("")
      setNewMenuUrl("")
    }
  }

  const handleAddWidget = (type: "search" | "categories" | "recentPosts" | "newsletter" | "html" | "tags") => {
    addSidebarWidget({
      id: Date.now().toString(),
      type,
      title:
        type === "search"
          ? "Search"
          : type === "categories"
            ? "Categories"
            : type === "recentPosts"
              ? "Recent Posts"
              : type === "newsletter"
                ? "Newsletter"
                : type === "tags"
                  ? "Tags"
                  : "Custom HTML",
      enabled: true,
      order: sidebarWidgets.length,
    })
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
            <div>
              <h1 className="text-4xl font-bold text-foreground">Customize Site</h1>
              <p className="text-muted-foreground">Manage themes, menus, and sidebar widgets</p>
            </div>
          </div>

          <div className="flex gap-6">
            <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <div className="flex-1 space-y-6">
              {/* Themes Tab */}
              {activeTab === "customize-themes" && (
                <>
                  <Card className="p-6 bg-card border-border">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Theme Colors</h2>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Primary Color</label>
                        <div className="flex gap-2">
                          <input
                            type="color"
                            value={selectedTheme.primaryColor}
                            onChange={(e) => updateTheme(selectedTheme.id, { primaryColor: e.target.value })}
                            className="w-16 h-10 rounded-lg cursor-pointer"
                          />
                          <input
                            type="text"
                            value={selectedTheme.primaryColor}
                            readOnly
                            className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-mono"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Accent Color</label>
                        <div className="flex gap-2">
                          <input
                            type="color"
                            value={selectedTheme.accentColor}
                            onChange={(e) => updateTheme(selectedTheme.id, { accentColor: e.target.value })}
                            className="w-16 h-10 rounded-lg cursor-pointer"
                          />
                          <input
                            type="text"
                            value={selectedTheme.accentColor}
                            readOnly
                            className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-mono"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Background Color</label>
                        <div className="flex gap-2">
                          <input
                            type="color"
                            value={selectedTheme.backgroundColor}
                            onChange={(e) => updateTheme(selectedTheme.id, { backgroundColor: e.target.value })}
                            className="w-16 h-10 rounded-lg cursor-pointer"
                          />
                          <input
                            type="text"
                            value={selectedTheme.backgroundColor}
                            readOnly
                            className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-mono"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Foreground Color</label>
                        <div className="flex gap-2">
                          <input
                            type="color"
                            value={selectedTheme.foregroundColor}
                            onChange={(e) => updateTheme(selectedTheme.id, { foregroundColor: e.target.value })}
                            className="w-16 h-10 rounded-lg cursor-pointer"
                          />
                          <input
                            type="text"
                            value={selectedTheme.foregroundColor}
                            readOnly
                            className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-mono"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Header Background</label>
                        <div className="flex gap-2">
                          <input
                            type="color"
                            value={selectedTheme.headerBg}
                            onChange={(e) => updateTheme(selectedTheme.id, { headerBg: e.target.value })}
                            className="w-16 h-10 rounded-lg cursor-pointer"
                          />
                          <input
                            type="text"
                            value={selectedTheme.headerBg}
                            readOnly
                            className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-mono"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Footer Background</label>
                        <div className="flex gap-2">
                          <input
                            type="color"
                            value={selectedTheme.footerBg}
                            onChange={(e) => updateTheme(selectedTheme.id, { footerBg: e.target.value })}
                            className="w-16 h-10 rounded-lg cursor-pointer"
                          />
                          <input
                            type="text"
                            value={selectedTheme.footerBg}
                            readOnly
                            className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Font Size (px)</label>
                        <input
                          type="number"
                          value={selectedTheme.fontSize}
                          onChange={(e) => updateTheme(selectedTheme.id, { fontSize: Number.parseInt(e.target.value) })}
                          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Border Radius (px)</label>
                        <input
                          type="number"
                          value={selectedTheme.borderRadius}
                          onChange={(e) =>
                            updateTheme(selectedTheme.id, { borderRadius: Number.parseInt(e.target.value) })
                          }
                          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Font Family</label>
                        <select
                          value={selectedTheme.fontFamily}
                          onChange={(e) => updateTheme(selectedTheme.id, { fontFamily: e.target.value })}
                          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        >
                          <option>system-ui, -apple-system, sans-serif</option>
                          <option>Georgia, serif</option>
                          <option>Courier New, monospace</option>
                          <option>"Trebuchet MS", sans-serif</option>
                        </select>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-card border-border">
                    <label className="block text-sm font-semibold text-foreground mb-2">Custom CSS</label>
                    <textarea
                      value={selectedTheme.customCSS}
                      onChange={(e) => updateTheme(selectedTheme.id, { customCSS: e.target.value })}
                      placeholder="/* Add custom CSS for your theme */"
                      rows={6}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </Card>

                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-6 text-lg">
                    Apply Theme
                  </Button>
                </>
              )}

              {/* Menu Tab */}
              {activeTab === "customize-menu" && (
                <>
                  <Card className="p-6 bg-card border-border">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Menu Items</h2>
                    <div className="space-y-4 mb-6">
                      {menuItems
                        .sort((a, b) => a.order - b.order)
                        .map((item) => (
                          <div key={item.id} className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                            <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />
                            <div className="flex-1">
                              <p className="font-semibold text-foreground">{item.label}</p>
                              <p className="text-sm text-muted-foreground">{item.url}</p>
                            </div>
                            <Button
                              onClick={() => deleteMenuItem(item.id)}
                              variant="outline"
                              className="border-red-200 text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                    </div>

                    <div className="border-t border-border pt-6 space-y-4">
                      <h3 className="font-semibold text-foreground">Add New Menu Item</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="Menu Label"
                          value={newMenuLabel}
                          onChange={(e) => setNewMenuLabel(e.target.value)}
                          className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                        <input
                          type="text"
                          placeholder="Menu URL"
                          value={newMenuUrl}
                          onChange={(e) => setNewMenuUrl(e.target.value)}
                          className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <Button
                        onClick={handleAddMenuItem}
                        className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Menu Item
                      </Button>
                    </div>
                  </Card>
                </>
              )}

              {/* Sidebar Widgets Tab */}
              {activeTab === "customize-sidebar" && (
                <>
                  <Card className="p-6 bg-card border-border">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Sidebar Widgets</h2>
                    <div className="space-y-3 mb-6">
                      {sidebarWidgets
                        .sort((a, b) => a.order - b.order)
                        .map((widget) => (
                          <div key={widget.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                            <div className="flex items-center gap-3 flex-1">
                              <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />
                              <div>
                                <p className="font-semibold text-foreground">{widget.title}</p>
                                <p className="text-xs text-muted-foreground capitalize">{widget.type}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={widget.enabled}
                                  onChange={(e) => updateSidebarWidget(widget.id, { enabled: e.target.checked })}
                                  className="w-4 h-4 rounded border-border"
                                />
                              </label>
                              <Button
                                onClick={() => deleteSidebarWidget(widget.id)}
                                variant="outline"
                                className="border-red-200 text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                    </div>

                    <div className="border-t border-border pt-6 space-y-4">
                      <h3 className="font-semibold text-foreground">Add Widget</h3>
                      <div className="grid grid-cols-3 gap-2">
                        <Button
                          onClick={() => handleAddWidget("search")}
                          variant="outline"
                          className="border-border hover:bg-muted"
                        >
                          Search
                        </Button>
                        <Button
                          onClick={() => handleAddWidget("categories")}
                          variant="outline"
                          className="border-border hover:bg-muted"
                        >
                          Categories
                        </Button>
                        <Button
                          onClick={() => handleAddWidget("recentPosts")}
                          variant="outline"
                          className="border-border hover:bg-muted"
                        >
                          Recent Posts
                        </Button>
                        <Button
                          onClick={() => handleAddWidget("newsletter")}
                          variant="outline"
                          className="border-border hover:bg-muted"
                        >
                          Newsletter
                        </Button>
                        <Button
                          onClick={() => handleAddWidget("tags")}
                          variant="outline"
                          className="border-border hover:bg-muted"
                        >
                          Tags
                        </Button>
                        <Button
                          onClick={() => handleAddWidget("html")}
                          variant="outline"
                          className="border-border hover:bg-muted"
                        >
                          Custom HTML
                        </Button>
                      </div>
                    </div>
                  </Card>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
