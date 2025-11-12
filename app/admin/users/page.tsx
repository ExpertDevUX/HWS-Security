"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AdminSidebar from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Trash2, Edit2, Plus, RefreshCw, Loader2 } from "lucide-react"
import { toast } from "sonner"

interface User {
  id: string
  email: string
  name: string
  role?: string
  created_at: string
  updated_at?: string
  status?: string
  raw_json?: any
}

export default function UsersPage() {
  const router = useRouter()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddUser, setShowAddUser] = useState(false)
  const [formData, setFormData] = useState({ email: "", name: "", role: "viewer" })
  const [editingUser, setEditingUser] = useState<User | null>(null)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/users")
      const data = await res.json()
      
      if (data.success) {
        setUsers(data.data || [])
      } else {
        toast.error(data.error || "Failed to fetch users")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to fetch users")
    } finally {
      setLoading(false)
    }
  }

  const handleAddUser = async () => {
    if (!formData.email || !formData.name) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          name: formData.name,
          raw_json: { role: formData.role },
        }),
      })

      const data = await res.json()
      
      if (data.success) {
        toast.success("User created successfully!")
        setFormData({ email: "", name: "", role: "viewer" })
        setShowAddUser(false)
        await fetchUsers()
      } else {
        toast.error(data.error || "Failed to create user")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to create user")
    }
  }

  const handleUpdateUser = async (user: User) => {
    try {
      const role = editingUser?.raw_json && typeof editingUser.raw_json === "object" && "role" in editingUser.raw_json
        ? editingUser.raw_json.role
        : formData.role
      
      const res = await fetch("/api/users", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: user.id,
          name: editingUser?.name || user.name,
          email: user.email,
          raw_json: { role },
        }),
      })

      const data = await res.json()
      
      if (data.success) {
        toast.success("User updated successfully!")
        setEditingUser(null)
        setFormData({ email: "", name: "", role: "viewer" })
        await fetchUsers()
      } else {
        toast.error(data.error || "Failed to update user")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to update user")
    }
  }

  const handleDeleteUser = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) {
      return
    }

    try {
      const res = await fetch(`/api/users?id=${id}`, {
        method: "DELETE",
      })

      const data = await res.json()
      
      if (data.success) {
        toast.success("User deleted successfully!")
        await fetchUsers()
      } else {
        toast.error(data.error || "Failed to delete user")
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to delete user")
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

  const getUserRole = (user: User) => {
    if (user.raw_json && typeof user.raw_json === "object" && "role" in user.raw_json) {
      return user.raw_json.role
    }
    return user.role || "viewer"
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />

      <main className="flex-1 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex items-center gap-4">
            <button onClick={() => router.back()} className="p-2 hover:bg-muted rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-foreground mb-2">User Management</h1>
              <p className="text-muted-foreground">Manage blog administrators, editors, and viewers</p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={fetchUsers}
                disabled={loading}
                variant="outline"
                className="border-border text-foreground hover:bg-muted"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Button
                onClick={() => {
                  setShowAddUser(true)
                  setEditingUser(null)
                  setFormData({ email: "", name: "", role: "viewer" })
                }}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Plus className="w-4 h-4 mr-2" /> Add User
              </Button>
            </div>
          </div>

          <div className="flex gap-6">
            {/* Sidebar */}
            <AdminSidebar activeTab="users" setActiveTab={() => {}} />

            {/* Main Content */}
            <div className="flex-1 space-y-6">
              {/* Add/Edit User Form */}
              {(showAddUser || editingUser) && (
                <Card className="p-6 bg-card border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    {editingUser ? "Edit User" : "Add New User"}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                      <input
                        type="email"
                        value={editingUser?.email || formData.email}
                        onChange={(e) => {
                          if (editingUser) {
                            setEditingUser({ ...editingUser, email: e.target.value })
                          } else {
                            setFormData({ ...formData, email: e.target.value })
                          }
                        }}
                        placeholder="user@example.com"
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        disabled={!!editingUser}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
                      <input
                        type="text"
                        value={editingUser?.name || formData.name}
                        onChange={(e) => {
                          if (editingUser) {
                            setEditingUser({ ...editingUser, name: e.target.value })
                          } else {
                            setFormData({ ...formData, name: e.target.value })
                          }
                        }}
                        placeholder="Full Name"
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Role</label>
                      <select
                        value={editingUser ? getUserRole(editingUser) : formData.role}
                        onChange={(e) => {
                          if (editingUser) {
                            setEditingUser({
                              ...editingUser,
                              raw_json: { ...(editingUser.raw_json || {}), role: e.target.value },
                            })
                          } else {
                            setFormData({ ...formData, role: e.target.value })
                          }
                        }}
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        <option value="viewer">Viewer</option>
                        <option value="editor">Editor</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => editingUser ? handleUpdateUser(editingUser) : handleAddUser()}
                        className="bg-accent text-accent-foreground hover:bg-accent/90"
                      >
                        {editingUser ? "Update User" : "Add User"}
                      </Button>
                      <Button
                        onClick={() => {
                          setShowAddUser(false)
                          setEditingUser(null)
                          setFormData({ email: "", name: "", role: "viewer" })
                        }}
                        variant="outline"
                        className="border-border text-foreground hover:bg-muted bg-transparent"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </Card>
              )}

              {/* Users Table */}
              <Card className="bg-card border-border overflow-hidden">
                {loading ? (
                  <div className="p-12 flex items-center justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-accent" />
                  </div>
                ) : users.length === 0 ? (
                  <div className="p-12 text-center">
                    <p className="text-muted-foreground">No users found. Add your first user to get started.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Name</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Email</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Role</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Joined</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {users.map((user) => {
                          const role = getUserRole(user)
                          return (
                            <tr key={user.id} className="hover:bg-muted/50 transition-colors">
                              <td className="px-6 py-4 text-sm text-foreground font-medium">{user.name}</td>
                              <td className="px-6 py-4 text-sm text-muted-foreground">{user.email}</td>
                              <td className="px-6 py-4 text-sm">
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                                    role === "admin"
                                      ? "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200"
                                      : role === "editor"
                                        ? "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
                                        : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
                                  }`}
                                >
                                  {role.charAt(0).toUpperCase() + role.slice(1)}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-sm text-muted-foreground">{formatDate(user.created_at)}</td>
                              <td className="px-6 py-4 text-sm space-x-2">
                                <button
                                  onClick={() => {
                                    setEditingUser(user)
                                    setShowAddUser(false)
                                    setFormData({ email: user.email, name: user.name, role: getUserRole(user) })
                                  }}
                                  className="text-accent hover:text-accent/80 font-medium inline-flex items-center gap-1"
                                >
                                  <Edit2 className="w-4 h-4" /> Edit
                                </button>
                                <span className="text-border">|</span>
                                <button
                                  onClick={() => handleDeleteUser(user.id)}
                                  className="text-red-600 hover:text-red-700 font-medium inline-flex items-center gap-1"
                                >
                                  <Trash2 className="w-4 h-4" /> Delete
                                </button>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
