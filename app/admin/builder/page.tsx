"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Save, Eye, Trash2, Move, Settings, Copy, Download, Upload } from "lucide-react"
import AdminSidebar from "@/components/admin-sidebar"
import { BuilderCanvas } from "@/components/builder-canvas"
import { BuilderSidebar } from "@/components/builder-sidebar"
import { BuilderToolbar } from "@/components/builder-toolbar"
import ElementSettings from "@/components/element-settings"

export default function PageBuilder() {
  const [activeTab, setActiveTab] = useState("builder")
  const [pageTitle, setPageTitle] = useState("New Page")
  const [pageSlug, setPageSlug] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState("blank")
  const [canvasElements, setCanvasElements] = useState([])
  const [isPreview, setIsPreview] = useState(false)
  const [selectedElement, setSelectedElement] = useState<any>(null)

  const templates = [
    { id: "blank", name: "Blank Page" },
    { id: "blog", name: "Blog Layout" },
    { id: "landing", name: "Landing Page" },
    { id: "portfolio", name: "Portfolio" },
    { id: "business", name: "Business Site" }
  ]

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .replace(/-+/g, '-')
  }

  const handleTitleChange = (title: string) => {
    setPageTitle(title)
    if (!pageSlug) {
      setPageSlug(generateSlug(title))
    }
  }

  const handleSave = () => {
    const pageData = {
      title: pageTitle,
      slug: pageSlug,
      template: selectedTemplate,
      elements: canvasElements,
      createdAt: new Date().toISOString()
    }
    
    console.log("Saving page:", pageData)
    // Here you would save to your database
    alert("Page saved successfully!")
  }

  const handlePreview = () => {
    setIsPreview(!isPreview)
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar activeTab="builder" setActiveTab={setActiveTab} />
      
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-card">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Page Builder</h1>
                <p className="text-sm text-muted-foreground">Create and customize your pages with drag and drop</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={handlePreview}>
                  <Eye className="w-4 h-4 mr-2" />
                  {isPreview ? 'Edit' : 'Preview'}
                </Button>
                <Button variant="outline" size="sm">
                  <Copy className="w-4 h-4 mr-2" />
                  Duplicate
                </Button>
                <Button variant="default" size="sm" onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Page
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Page Settings */}
        <div className="border-b border-border bg-card px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="page-title">Page Title</Label>
              <Input
                id="page-title"
                value={pageTitle}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Enter page title"
              />
            </div>
            <div>
              <Label htmlFor="page-slug">URL Slug</Label>
              <Input
                id="page-slug"
                value={pageSlug}
                onChange={(e) => setPageSlug(e.target.value)}
                placeholder="page-url-slug"
              />
            </div>
            <div>
              <Label htmlFor="template">Template</Label>
              <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                <SelectTrigger id="template">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {templates.map((template) => (
                    <SelectItem key={template.id} value={template.id}>
                      {template.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button variant="outline" size="sm" className="w-full">
                <Settings className="w-4 h-4 mr-2" />
                Advanced
              </Button>
            </div>
          </div>
        </div>

        {/* Builder Interface */}
        <div className="flex-1 flex">
          {!isPreview && (
            <BuilderSidebar 
              onAddElement={(element) => setCanvasElements([...canvasElements, element])}
            />
          )}
          
          <div className="flex-1 flex flex-col">
            <BuilderToolbar 
              elements={canvasElements}
              onElementsChange={setCanvasElements}
              isPreview={isPreview}
              selectedElement={selectedElement}
              onElementUpdate={(elementId, updates) => {
                setCanvasElements(canvasElements.map(el => 
                  el.id === elementId ? { ...el, ...updates } : el
                ))
              }}
            />
            
            <BuilderCanvas
              elements={canvasElements}
              onElementsChange={setCanvasElements}
              isPreview={isPreview}
              selectedElement={selectedElement}
              onElementSelect={setSelectedElement}
            />
          </div>

          {!isPreview && (
            <div className="w-80 border-l border-border bg-card">
              <ElementSettings
                selectedElement={selectedElement}
                onUpdate={(updatedSettings) => {
                  if (selectedElement) {
                    setCanvasElements(canvasElements.map(el =>
                      el.id === selectedElement.id ? { ...el, settings: updatedSettings } : el
                    ));
                  }
                }}
                onUpdateContent={(updatedContent) => {
                  if (selectedElement) {
                    setCanvasElements(canvasElements.map(el =>
                      el.id === selectedElement.id ? { ...el, content: updatedContent } : el
                    ));
                  }
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}