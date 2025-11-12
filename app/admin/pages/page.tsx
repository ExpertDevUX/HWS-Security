"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AdminSidebar from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Plus, Edit2, Trash2, Eye, Save, X, Globe, FileText } from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"

interface Page {
  id: string
  title: string
  slug: string
  content: string
  meta_description?: string
  meta_keywords?: string
  is_published: boolean
  template: string
  created_at: string
  updated_at: string
}

export default function PagesPage() {
  const router = useRouter()
  const [pages, setPages] = useState<Page[]>([])
  const [loading, setLoading] = useState(true)
  const [editingPage, setEditingPage] = useState<Page | null>(null)
  const [showAddPage, setShowAddPage] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
    meta_description: "",
    meta_keywords: "",
    is_published: false,
    template: "default",
  })

  useEffect(() => {
    fetchPages()
  }, [])

  const fetchPages = async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/pages")
      const data = await res.json()
      
      if (data.success) {
        setPages(data.data || [])
      } else {
        toast.error(data.error || "Failed to fetch pages")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to fetch pages")
    } finally {
      setLoading(false)
    }
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  }

  const handleCreatePage = async () => {
    if (!formData.title.trim() || !formData.slug.trim()) {
      toast.error("Title and slug are required")
      return
    }

    try {
      const res = await fetch("/api/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await res.json()
      
      if (data.success) {
        toast.success("Page created successfully!")
        setFormData({
          title: "",
          slug: "",
          content: "",
          meta_description: "",
          meta_keywords: "",
          is_published: false,
          template: "default",
        })
        setShowAddPage(false)
        await fetchPages()
      } else {
        toast.error(data.error || "Failed to create page")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to create page")
    }
  }

  const handleUpdatePage = async (page: Page) => {
    try {
      const res = await fetch("/api/pages", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: page.id,
          ...page,
        }),
      })

      const data = await res.json()
      
      if (data.success) {
        toast.success("Page updated successfully!")
        setEditingPage(null)
        await fetchPages()
      } else {
        toast.error(data.error || "Failed to update page")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to update page")
    }
  }

  const handleDeletePage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this page?")) {
      return
    }

    try {
      const res = await fetch(`/api/pages?id=${id}`, {
        method: "DELETE",
      })

      const data = await res.json()
      
      if (data.success) {
        toast.success("Page deleted successfully!")
        await fetchPages()
      } else {
        toast.error(data.error || "Failed to delete page")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to delete page")
    }
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A"
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
    } catch {
      return dateString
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
              <h1 className="text-4xl font-bold text-foreground mb-2">Page Management</h1>
              <p className="text-muted-foreground">Create and manage custom pages for your website</p>
            </div>
            <Button
              onClick={() => {
                setShowAddPage(true)
                setEditingPage(null)
                setFormData({
                  title: "",
                  slug: "",
                  content: "",
                  meta_description: "",
                  meta_keywords: "",
                  is_published: false,
                  template: "default",
                })
              }}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Plus className="w-4 h-4 mr-2" /> New Page
            </Button>
          </div>

          <div className="flex gap-6">
            <AdminSidebar activeTab="pages" setActiveTab={() => {}} />

            <div className="flex-1 space-y-6">
              {/* Add/Edit Page Form */}
              {(showAddPage || editingPage) && (
                <Card className="p-6 bg-card border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    {editingPage ? "Edit Page" : "Create New Page"}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Title</label>
                      <input
                        type="text"
                        value={editingPage?.title || formData.title}
                        onChange={(e) => {
                          const title = e.target.value
                          if (editingPage) {
                            setEditingPage({ ...editingPage, title })
                          } else {
                            setFormData({ ...formData, title, slug: generateSlug(title) })
                          }
                        }}
                        placeholder="About Us"
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Slug (URL)</label>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">/</span>
                        <input
                          type="text"
                          value={editingPage?.slug || formData.slug}
                          onChange={(e) => {
                            const slug = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-")
                            if (editingPage) {
                              setEditingPage({ ...editingPage, slug })
                            } else {
                              setFormData({ ...formData, slug })
                            }
                          }}
                          placeholder="about-us"
                          className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">URL: /{editingPage?.slug || formData.slug}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Content</label>
                      <textarea
                        value={editingPage?.content || formData.content}
                        onChange={(e) => {
                          if (editingPage) {
                            setEditingPage({ ...editingPage, content: e.target.value })
                          } else {
                            setFormData({ ...formData, content: e.target.value })
                          }
                        }}
                        placeholder="Page content (HTML supported)"
                        rows={10}
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent font-mono text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Meta Description</label>
                        <input
                          type="text"
                          value={editingPage?.meta_description || formData.meta_description}
                          onChange={(e) => {
                            if (editingPage) {
                              setEditingPage({ ...editingPage, meta_description: e.target.value })
                            } else {
                              setFormData({ ...formData, meta_description: e.target.value })
                            }
                          }}
                          placeholder="SEO description"
                          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Template</label>
                        <select
                          value={editingPage?.template || formData.template}
                          onChange={(e) => {
                            if (editingPage) {
                              setEditingPage({ ...editingPage, template: e.target.value })
                            } else {
                              setFormData({ ...formData, template: e.target.value })
                            }
                          }}
                          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        >
                          <option value="default">Default</option>
                          <option value="full-width">Full Width</option>
                          <option value="sidebar">With Sidebar</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="is_published"
                        checked={editingPage?.is_published || formData.is_published}
                        onChange={(e) => {
                          if (editingPage) {
                            setEditingPage({ ...editingPage, is_published: e.target.checked })
                          } else {
                            setFormData({ ...formData, is_published: e.target.checked })
                          }
                        }}
                        className="w-4 h-4"
                      />
                      <label htmlFor="is_published" className="text-sm font-medium text-foreground">
                        Publish immediately
                      </label>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => editingPage ? handleUpdatePage(editingPage) : handleCreatePage()}
                        className="bg-accent text-accent-foreground hover:bg-accent/90"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        {editingPage ? "Update Page" : "Create Page"}
                      </Button>
                      <Button
                        onClick={() => {
                          setShowAddPage(false)
                          setEditingPage(null)
                          setFormData({
                            title: "",
                            slug: "",
                            content: "",
                            meta_description: "",
                            meta_keywords: "",
                            is_published: false,
                            template: "default",
                          })
                        }}
                        variant="outline"
                        className="border-border text-foreground hover:bg-muted"
                      >
                        <X className="w-4 h-4 mr-2" /> Cancel
                      </Button>
                    </div>
                  </div>
                </Card>
              )}

              {/* Pages List */}
              {loading ? (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">Loading pages...</p>
                </Card>
              ) : pages.length === 0 ? (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">No pages found. Create your first page to get started.</p>
                </Card>
              ) : (
                <Card className="bg-card border-border overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Title</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Slug</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Created</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {pages.map((page) => (
                          <tr key={page.id} className="hover:bg-muted/50 transition-colors">
                            <td className="px-6 py-4 text-sm text-foreground font-medium">{page.title}</td>
                            <td className="px-6 py-4 text-sm text-muted-foreground">/{page.slug}</td>
                            <td className="px-6 py-4 text-sm">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-medium ${
                                  page.is_published
                                    ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
                                    : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
                                }`}
                              >
                                {page.is_published ? "Published" : "Draft"}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-muted-foreground">{formatDate(page.created_at)}</td>
                            <td className="px-6 py-4 text-sm space-x-2">
                              {page.is_published && (
                                <Link href={`/${page.slug}`} target="_blank">
                                  <button className="text-accent hover:text-accent/80 font-medium inline-flex items-center gap-1">
                                    <Eye className="w-4 h-4" /> View
                                  </button>
                                </Link>
                              )}
                              <button
                                onClick={() => {
                                  setEditingPage(page)
                                  setShowAddPage(false)
                                }}
                                className="text-accent hover:text-accent/80 font-medium inline-flex items-center gap-1"
                              >
                                <Edit2 className="w-4 h-4" /> Edit
                              </button>
                              <span className="text-border">|</span>
                              <button
                                onClick={() => handleDeletePage(page.id)}
                                className="text-red-600 hover:text-red-700 font-medium inline-flex items-center gap-1"
                              >
                                <Trash2 className="w-4 h-4" /> Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

