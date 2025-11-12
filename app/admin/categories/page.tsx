"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Plus, Edit2, Check, X } from "lucide-react"
import AdminSidebar from "@/components/admin-sidebar"
import { useRouter } from "next/navigation"

interface Category {
  name: string
  postCount: number
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [newCategory, setNewCategory] = useState("")
  const [editingCategory, setEditingCategory] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("categories")

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories')
      if (response.ok) {
        const data = await response.json()
        setCategories(data)
      } else {
        console.error('Failed to fetch categories')
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    } finally {
      setLoading(false)
    }
  }

  const addCategory = async () => {
    if (!newCategory.trim()) return

    try {
      const response = await fetch('/api/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newCategory.trim() }),
      })

      if (response.ok) {
        setNewCategory('')
        fetchCategories()
      } else {
        console.error('Failed to add category')
      }
    } catch (error) {
      console.error('Error adding category:', error)
    }
  }

  const deleteCategory = async (categoryName: string) => {
    if (!confirm(`Are you sure you want to delete the category "${categoryName}"?\n\nThis will set all posts in this category to have no category.`)) {
      return
    }

    try {
      const response = await fetch(`/api/categories/${encodeURIComponent(categoryName)}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        fetchCategories()
      } else {
        console.error('Failed to delete category')
      }
    } catch (error) {
      console.error('Error deleting category:', error)
    }
  }

  const startEditing = (categoryName: string) => {
    setEditingCategory(categoryName)
    setEditValue(categoryName)
  }

  const saveEdit = async () => {
    if (!editValue.trim() || editingCategory === editValue.trim()) {
      cancelEdit()
      return
    }

    try {
      const response = await fetch(`/api/categories/${encodeURIComponent(editingCategory!)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ newName: editValue.trim() }),
      })

      if (response.ok) {
        fetchCategories()
        cancelEdit()
      } else {
        console.error('Failed to update category')
      }
    } catch (error) {
      console.error('Error updating category:', error)
    }
  }

  const cancelEdit = () => {
    setEditingCategory(null)
    setEditValue('')
  }

  const handleKeyPress = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter') {
      action()
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          
          <div className="flex-1">
            <Card className="p-6 bg-card border-border">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-foreground">Category Management</h1>
              </div>

              {/* Add New Category */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-foreground mb-3">Add New Category</h2>
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Enter category name..."
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    onKeyPress={(e) => handleKeyPress(e, addCategory)}
                    className="flex-1"
                  />
                  <Button onClick={addCategory} className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Plus className="w-4 h-4 mr-1" />
                    Add Category
                  </Button>
                </div>
              </div>

              {/* Categories List */}
              <div>
                <h2 className="text-lg font-semibold text-foreground mb-3">Existing Categories</h2>
                
                {loading ? (
                  <div className="text-center py-8 text-muted-foreground">Loading categories...</div>
                ) : categories.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No categories found. Add your first category above.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <div key={category.name} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center gap-3">
                          {editingCategory === category.name ? (
                            <div className="flex items-center gap-2">
                              <Input
                                type="text"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                onKeyPress={(e) => handleKeyPress(e, saveEdit)}
                                className="w-48"
                                autoFocus
                              />
                              <Button onClick={saveEdit} size="sm" className="bg-green-600 hover:bg-green-700">
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button onClick={cancelEdit} size="sm" variant="outline">
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          ) : (
                            <>
                              <span className="font-medium text-foreground">{category.name}</span>
                              <span className="text-sm text-muted-foreground">({category.postCount} posts)</span>
                            </>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {editingCategory !== category.name && (
                            <>
                              <Button
                                onClick={() => startEditing(category.name)}
                                size="sm"
                                variant="outline"
                                className="text-blue-600 hover:text-blue-700"
                              >
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button
                                onClick={() => deleteCategory(category.name)}
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}