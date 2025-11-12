"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import RichTextEditor from "@/components/rich-text-editor"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter, useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import { ArrowLeft, Save, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { useAuth } from "@/lib/auth-context"
import ImageUploader from "@/components/image-uploader"

export default function BlogEditor() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const postId = searchParams.get("id")
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "Security",
    status: "Draft" as "Published" | "Draft",
    image: "/blog-concept.png",
    meta_description: "",
    meta_keywords: "",
    slug: "",
  })

  useEffect(() => {
    if (postId) {
      fetchPost()
    }
  }, [postId])

  const fetchPost = async () => {
    try {
      setLoading(true)
      const res = await fetch(`/api/posts?id=${postId}`)
      const data = await res.json()
      
      if (data.success && data.data) {
        const post = data.data
        setFormData({
          title: post.title || "",
          content: post.content || "",
          category: post.category || "Security",
          status: post.status || "Draft",
          image: post.image || "/blog-concept.png",
          meta_description: post.meta_description || "",
          meta_keywords: post.meta_keywords || "",
          slug: post.slug || generateSlug(post.title || ""),
        })
      } else {
        toast.error("Failed to load post")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to load post")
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

  const handleSave = async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      toast.error("Please fill in title and content")
      return
    }

    try {
      setSaving(true)
      const slug = formData.slug || generateSlug(formData.title)
      const postData = {
        ...formData,
        slug,
        author: user?.name || "Admin User",
      }

      const url = postId ? "/api/posts" : "/api/posts"
      const method = postId ? "PUT" : "POST"
      const body = postId ? { id: postId, ...postData } : postData

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      const data = await res.json()
      
      if (data.success) {
        toast.success(postId ? "Post updated successfully!" : "Post created successfully!")
        
        // Auto-update menus
        try {
          await fetch("/api/menus/auto-update", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: "post",
              action: postId ? "update" : "create",
              data: { ...postData, id: data.data?.id || postId },
            }),
          })
        } catch (menuError) {
          console.log("Menu auto-update skipped:", menuError)
        }
        
        router.push("/admin/dashboard?tab=blogs")
      } else {
        toast.error(data.error || "Failed to save post")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to save post")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />

      <main className="flex-1 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex items-center gap-4">
            <button onClick={() => router.back()} className="p-2 hover:bg-muted rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground">{postId ? "Edit Post" : "Create New Post"}</h1>
              <p className="text-muted-foreground mt-1">
                {postId ? "Update your blog post content and settings" : "Create a new blog post for your website"}
              </p>
            </div>
          </div>

          {loading ? (
            <Card className="p-12 text-center">
              <Loader2 className="w-8 h-8 animate-spin text-accent mx-auto mb-4" />
              <p className="text-muted-foreground">Loading post...</p>
            </Card>
          ) : (
          <div className="space-y-6">
            {/* Title and Category/Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6 bg-card border-border">
                <label className="block text-sm font-semibold text-foreground mb-2">Post Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => {
                    const title = e.target.value
                    setFormData({ 
                      ...formData, 
                      title,
                      slug: formData.slug || generateSlug(title)
                    })
                  }}
                  placeholder="Enter post title"
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </Card>

              <Card className="p-6 bg-card border-border">
                <label className="block text-sm font-semibold text-foreground mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option>Security</option>
                  <option>Best Practices</option>
                  <option>Education</option>
                  <option>News & Updates</option>
                  <option>Technical Guide</option>
                </select>
              </Card>
            </div>

            {/* Status */}
            <Card className="p-6 bg-card border-border">
              <label className="block text-sm font-semibold text-foreground mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as "Published" | "Draft" })}
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option>Draft</option>
                <option>Published</option>
              </select>
            </Card>

            {/* URL Slug */}
            <Card className="p-6 bg-card border-border">
              <label className="block text-sm font-semibold text-foreground mb-2">URL Slug</label>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">/blog/</span>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => {
                    const slug = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-")
                    setFormData({ ...formData, slug })
                  }}
                  placeholder="post-url-slug"
                  className="flex-1 px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">Full URL: /blog/{formData.slug || "your-slug"}</p>
            </Card>

            {/* SEO Fields */}
            <Card className="p-6 bg-card border-border">
              <label className="block text-sm font-semibold text-foreground mb-2">Meta Description (SEO)</label>
              <textarea
                value={formData.meta_description}
                onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
                placeholder="Enter meta description for SEO (150-160 characters recommended)"
                maxLength={160}
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <p className="text-xs text-muted-foreground mt-1">{formData.meta_description.length}/160 characters</p>
            </Card>

            <Card className="p-6 bg-card border-border">
              <label className="block text-sm font-semibold text-foreground mb-2">Meta Keywords (SEO)</label>
              <input
                type="text"
                value={formData.meta_keywords}
                onChange={(e) => setFormData({ ...formData, meta_keywords: e.target.value })}
                placeholder="Enter keywords separated by commas"
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <p className="text-xs text-muted-foreground mt-1">Example: security, cybersecurity, best practices</p>
            </Card>

            {/* Content Editor */}
            <Card className="p-6 bg-card border-border">
              <label className="block text-sm font-semibold text-foreground mb-4">Post Content</label>
              <RichTextEditor value={formData.content} onChange={(content) => setFormData({ ...formData, content })} />
            </Card>

            {/* Image */}
            <Card className="p-6 bg-card border-border">
              <label className="block text-sm font-semibold text-foreground mb-2">Featured Image</label>
              <ImageUploader
                initialImage={formData.image}
                onUpload={(url) => setFormData({ ...formData, image: url })}
              />
              <div className="w-full h-48 rounded-lg overflow-hidden bg-muted border border-border mt-4">
                <img src={formData.image || "/placeholder.svg"} alt="Featured" className="w-full h-full object-cover" />
              </div>
            </Card>

            {/* Actions */}
            <div className="flex gap-4">
              <Button 
                onClick={handleSave} 
                disabled={saving || loading}
                className="bg-accent text-accent-foreground hover:bg-accent/90 flex-1"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {postId ? "Update Post" : "Create Post"}
                  </>
                )}
              </Button>
              <Button
                onClick={() => router.back()}
                disabled={saving}
                variant="outline"
                className="flex-1 border-border text-foreground hover:bg-muted"
              >
                Cancel
              </Button>
            </div>
          </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
