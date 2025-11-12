"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AdminSidebar from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"
import { FileText, Settings, Eye, TrendingUp, Edit2, Trash2, Users, Database, RefreshCw, AlertCircle, Layout, Menu, Loader2 } from "lucide-react"
import { useState, useEffect } from "react"
import { useBlogStore } from "@/lib/blog-data"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useThemeStore } from "@/lib/theme-store"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

const chartData = [
  { month: "Jan", posts: 4, views: 2400, engagement: 2210 },
  { month: "Feb", posts: 3, views: 1398, engagement: 2210 },
  { month: "Mar", posts: 2, views: 9800, engagement: 2290 },
  { month: "Apr", posts: 5, views: 3908, engagement: 2000 },
  { month: "May", posts: 3, views: 4800, engagement: 2181 },
  { month: "Jun", posts: 6, views: 3800, engagement: 2500 },
]

function BlogPostsTab() {
  const router = useRouter()
  const [dbPosts, setDbPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/posts")
      const data = await res.json()
      
      if (data.success) {
        setDbPosts(data.data || [])
      } else {
        toast.error(data.error || "Failed to fetch posts")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to fetch posts")
    } finally {
      setLoading(false)
    }
  }

  const handleDeletePost = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) {
      return
    }

    try {
      const res = await fetch(`/api/posts?id=${id}`, {
        method: "DELETE",
      })

      const data = await res.json()

      if (data.success) {
        toast.success("Post deleted successfully!")
        await fetchPosts()
      } else {
        toast.error(data.error || "Failed to delete post")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to delete post")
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-foreground">Blog Posts</h2>
        <div className="flex gap-2">
          <Button
            onClick={fetchPosts}
            disabled={loading}
            variant="outline"
            size="sm"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          <Link href="/admin/blog-editor">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">+ New Post</Button>
          </Link>
        </div>
      </div>

      <Card className="bg-card border-border overflow-hidden">
        {loading ? (
          <div className="p-12 flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : dbPosts.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-muted-foreground">No posts found. Create your first post to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Title</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Category</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Views</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {dbPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 text-sm text-foreground font-medium">{post.title}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{post.category}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{formatDate(post.created_at)}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{post.views || 0}</td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          post.status === "Published"
                            ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
                            : "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200"
                        }`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm space-x-2">
                      {post.status === "Published" && post.slug && (
                        <>
                          <Link href={`/blog/${post.slug}`} target="_blank">
                            <button className="text-accent hover:text-accent/80 font-medium inline-flex items-center gap-1">
                              <Eye className="w-4 h-4" /> View
                            </button>
                          </Link>
                          <span className="text-border">|</span>
                        </>
                      )}
                      <Link href={`/admin/blog-editor?id=${post.id}`}>
                        <button className="text-accent hover:text-accent/80 font-medium inline-flex items-center gap-1">
                          <Edit2 className="w-4 h-4" /> Edit
                        </button>
                      </Link>
                      <span className="text-border">|</span>
                      <button
                        onClick={() => handleDeletePost(post.id)}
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
        )}
      </Card>
    </div>
  )
}

export default function AdminDashboard() {
  const searchParams = useSearchParams()
  const initialTab = searchParams.get("tab") || "overview"
  const [activeTab, setActiveTab] = useState(initialTab)
  const { posts, deletePost } = useBlogStore()
  const { colors, customCss, setColors, setCustomCss, applyTheme } = useThemeStore()
  const [dbStats, setDbStats] = useState({ 
    users: 0, 
    posts: 0, 
    pages: 0,
    menus: 0,
    loading: true, 
    error: null as string | null 
  })
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    applyTheme()
    fetchDbStats()
  }, [applyTheme])

  const fetchDbStats = async () => {
    try {
      setIsRefreshing(true)
      const [usersRes, postsRes, pagesRes, menusRes] = await Promise.all([
        fetch("/api/users"),
        fetch("/api/posts"),
        fetch("/api/pages"),
        fetch("/api/menus"),
      ])
      
      if (usersRes.ok && postsRes.ok && pagesRes.ok && menusRes.ok) {
        const usersData = await usersRes.json()
        const postsData = await postsRes.json()
        const pagesData = await pagesRes.json()
        const menusData = await menusRes.json()
        setDbStats({
          users: usersData.data?.length || 0,
          posts: postsData.data?.length || 0,
          pages: pagesData.data?.length || 0,
          menus: menusData.data?.length || 0,
          loading: false,
          error: null,
        })
      } else {
        setDbStats({
          users: 0,
          posts: 0,
          pages: 0,
          menus: 0,
          loading: false,
          error: "Failed to connect to database",
        })
      }
    } catch (error: any) {
      setDbStats({
        users: 0,
        posts: 0,
        pages: 0,
        menus: 0,
        loading: false,
        error: error.message || "Database connection error",
      })
    } finally {
      setIsRefreshing(false)
    }
  }

  const handleInitDatabase = async () => {
    try {
      setIsRefreshing(true)
      const res = await fetch("/api/db/init", { method: "POST" })
      const data = await res.json()
      
      if (data.success) {
        toast.success("Database initialized successfully!")
        await fetchDbStats()
      } else {
        toast.error(data.error || "Failed to initialize database")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to initialize database")
    } finally {
      setIsRefreshing(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />

      <main className="flex-1 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your blog content, templates, and design settings</p>
          </div>

          <div className="flex gap-6">
            {/* Sidebar */}
            <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Main Content */}
            <div className="flex-1">
              {activeTab === "overview" && (
                <div className="space-y-6">
                  {/* Database Connection Status */}
                  {dbStats.error && (
                    <Card className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                          <div>
                            <p className="font-semibold text-yellow-900 dark:text-yellow-100">Database Connection Issue</p>
                            <p className="text-sm text-yellow-700 dark:text-yellow-300">{dbStats.error}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            onClick={handleInitDatabase}
                            disabled={isRefreshing}
                            variant="outline"
                            size="sm"
                            className="border-yellow-300 dark:border-yellow-700"
                          >
                            {isRefreshing ? (
                              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                            ) : (
                              <Database className="w-4 h-4 mr-2" />
                            )}
                            Initialize DB
                          </Button>
                          <Button
                            onClick={fetchDbStats}
                            disabled={isRefreshing}
                            variant="outline"
                            size="sm"
                            className="border-yellow-300 dark:border-yellow-700"
                          >
                            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                            Refresh
                          </Button>
                        </div>
                      </div>
                    </Card>
                  )}

                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card className="p-6 bg-card border-border hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Total Posts</p>
                          <p className="text-3xl font-bold text-foreground">
                            {dbStats.loading ? "..." : dbStats.posts}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Blog posts in database
                          </p>
                        </div>
                        <FileText className="w-10 h-10 text-accent" />
                      </div>
                    </Card>

                    <Card className="p-6 bg-card border-border hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Total Pages</p>
                          <p className="text-3xl font-bold text-foreground">
                            {dbStats.loading ? "..." : dbStats.pages}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Custom pages created
                          </p>
                        </div>
                        <Layout className="w-10 h-10 text-accent" />
                      </div>
                    </Card>

                    <Card className="p-6 bg-card border-border hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Total Users</p>
                          <p className="text-3xl font-bold text-foreground">
                            {dbStats.loading ? "..." : dbStats.users}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Registered users
                          </p>
                        </div>
                        <Users className="w-10 h-10 text-accent" />
                      </div>
                    </Card>

                    <Card className="p-6 bg-card border-border hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Total Menus</p>
                          <p className="text-3xl font-bold text-foreground">
                            {dbStats.loading ? "..." : dbStats.menus}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Navigation menus
                          </p>
                        </div>
                        <Menu className="w-10 h-10 text-accent" />
                      </div>
                    </Card>
                  </div>

                  {/* Database Status Card */}
                  <Card className="p-6 bg-card border-border">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Database className="w-5 h-5 text-accent" />
                        <h3 className="text-lg font-semibold text-foreground">Database Status</h3>
                      </div>
                      <Button
                        onClick={fetchDbStats}
                        disabled={isRefreshing}
                        variant="outline"
                        size="sm"
                      >
                        <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                        Refresh
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Database Type</p>
                        <p className="text-lg font-semibold text-foreground">
                          {typeof window !== "undefined" ? (process.env.NEXT_PUBLIC_DATABASE_TYPE || "Auto-detect") : "Auto-detect"}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Connection Status</p>
                        <p className={`text-lg font-semibold ${dbStats.error ? "text-red-600" : "text-green-600"}`}>
                          {dbStats.loading ? "Checking..." : dbStats.error ? "Disconnected" : "Connected"}
                        </p>
                      </div>
                    </div>
                  </Card>

                  {/* Charts */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="p-6 bg-card border-border">
                      <h3 className="text-lg font-semibold text-foreground mb-4">Posts & Engagement</h3>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                          <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                          <YAxis stroke="var(--color-muted-foreground)" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "var(--color-card)",
                              border: "1px solid var(--color-border)",
                            }}
                          />
                          <Legend />
                          <Bar dataKey="posts" fill="var(--color-accent)" />
                          <Bar dataKey="engagement" fill="var(--color-primary)" />
                        </BarChart>
                      </ResponsiveContainer>
                    </Card>

                    <Card className="p-6 bg-card border-border">
                      <h3 className="text-lg font-semibold text-foreground mb-4">Monthly Views</h3>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                          <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                          <YAxis stroke="var(--color-muted-foreground)" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "var(--color-card)",
                              border: "1px solid var(--color-border)",
                            }}
                          />
                          <Line type="monotone" dataKey="views" stroke="var(--color-accent)" strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </Card>
                  </div>
                </div>
              )}

              {activeTab === "blogs" && (
                <BlogPostsTab />
              )}

              {activeTab === "themes" && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-foreground">Theme Settings</h2>

                  {/* Color Customization */}
                  <div className="space-y-6">
                    {/* Primary Color */}
                    <Card className="p-6 bg-card border-border">
                      <label className="block text-sm font-semibold text-foreground mb-4">Primary Color</label>
                      <div className="flex items-center gap-4">
                        <div
                          className="w-16 h-16 rounded-lg border-2 border-border"
                          style={{ backgroundColor: `color(${colors.primary})` }}
                        ></div>
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground mb-2">Deep Security Blue</p>
                          <input
                            type="text"
                            value={colors.primary}
                            onChange={(e) => setColors({ primary: e.target.value })}
                            className="w-full px-3 py-2 text-sm border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                          />
                        </div>
                      </div>
                    </Card>

                    {/* Accent Color */}
                    <Card className="p-6 bg-card border-border">
                      <label className="block text-sm font-semibold text-foreground mb-4">Accent Color</label>
                      <div className="flex items-center gap-4">
                        <div
                          className="w-16 h-16 rounded-lg border-2 border-border"
                          style={{ backgroundColor: `color(${colors.accent})` }}
                        ></div>
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground mb-2">Vibrant Tech Orange</p>
                          <input
                            type="text"
                            value={colors.accent}
                            onChange={(e) => setColors({ accent: e.target.value })}
                            className="w-full px-3 py-2 text-sm border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                          />
                        </div>
                      </div>
                    </Card>

                    {/* Background Color */}
                    <Card className="p-6 bg-card border-border">
                      <label className="block text-sm font-semibold text-foreground mb-4">Background Color</label>
                      <div className="flex items-center gap-4">
                        <div
                          className="w-16 h-16 rounded-lg border-2 border-border"
                          style={{ backgroundColor: `color(${colors.background})` }}
                        ></div>
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground mb-2">Light Background</p>
                          <input
                            type="text"
                            value={colors.background}
                            onChange={(e) => setColors({ background: e.target.value })}
                            className="w-full px-3 py-2 text-sm border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                          />
                        </div>
                      </div>
                    </Card>

                    {/* Foreground Color */}
                    <Card className="p-6 bg-card border-border">
                      <label className="block text-sm font-semibold text-foreground mb-4">Foreground Color</label>
                      <div className="flex items-center gap-4">
                        <div
                          className="w-16 h-16 rounded-lg border-2 border-border"
                          style={{ backgroundColor: `color(${colors.foreground})` }}
                        ></div>
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground mb-2">Dark Text</p>
                          <input
                            type="text"
                            value={colors.foreground}
                            onChange={(e) => setColors({ foreground: e.target.value })}
                            className="w-full px-3 py-2 text-sm border border-border rounded bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                          />
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Color Palette Preview */}
                  <Card className="p-8 bg-card border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-6">Color Palette Preview</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div className="text-center">
                        <div className="w-full h-20 rounded-lg bg-primary mb-2"></div>
                        <p className="text-xs font-semibold text-foreground">Primary</p>
                      </div>
                      <div className="text-center">
                        <div className="w-full h-20 rounded-lg bg-accent mb-2"></div>
                        <p className="text-xs font-semibold text-foreground">Accent</p>
                      </div>
                      <div className="text-center">
                        <div className="w-full h-20 rounded-lg bg-background border border-border mb-2"></div>
                        <p className="text-xs font-semibold text-foreground">Background</p>
                      </div>
                      <div className="text-center">
                        <div className="w-full h-20 rounded-lg bg-card border border-border mb-2"></div>
                        <p className="text-xs font-semibold text-foreground">Card</p>
                      </div>
                      <div className="text-center">
                        <div className="w-full h-20 rounded-lg bg-muted mb-2"></div>
                        <p className="text-xs font-semibold text-foreground">Muted</p>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {activeTab === "css" && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-foreground">Custom CSS</h2>

                  <Card className="p-6 bg-card border-border">
                    <label className="block text-sm font-semibold text-foreground mb-4">Add Custom CSS</label>
                    <textarea
                      value={customCss}
                      onChange={(e) => setCustomCss(e.target.value)}
                      placeholder={`/* Add your custom CSS here */
.custom-class {
  color: var(--color-accent);
  font-weight: bold;
}`}
                      className="w-full min-h-96 p-4 border border-border rounded-lg bg-background text-foreground font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    <p className="text-xs text-muted-foreground mt-3">CSS changes apply automatically</p>
                  </Card>

                  <Card className="p-6 bg-blue-50 border border-blue-200">
                    <h3 className="font-semibold text-blue-900 mb-2">Available CSS Variables</h3>
                    <p className="text-sm text-blue-800 font-mono">
                      --primary | --accent | --background | --foreground | --color-muted | --color-border
                    </p>
                  </Card>
                </div>
              )}

              {activeTab === "colors" && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-foreground">Production Color Settings</h2>
                  <p className="text-muted-foreground">These colors are applied site-wide and override defaults</p>

                  {/* ... existing code ... */}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
