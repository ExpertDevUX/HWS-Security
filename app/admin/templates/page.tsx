"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AdminSidebar from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import TemplatePreview from "@/components/template-preview"
import { useTemplateStore, type TemplateLayout } from "@/lib/template-store"
import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function TemplatesPage() {
  const router = useRouter()
  const { templates, selectedTemplate, setSelectedTemplate, deleteTemplate, updateTemplate } = useTemplateStore()
  const [activeTab, setActiveTab] = useState("templates")
  const [editingTemplate, setEditingTemplate] = useState<TemplateLayout | null>(null)

  const handleDeleteTemplate = (id: string) => {
    if (confirm("Are you sure you want to delete this template?")) {
      deleteTemplate(id)
    }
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
            <div>
              <h1 className="text-4xl font-bold text-foreground">Template Layouts</h1>
              <p className="text-muted-foreground">Customize your blog layout, header, footer, and navigation</p>
            </div>
          </div>

          <div className="flex gap-6">
            <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Main Content */}
            <div className="flex-1 space-y-6">
              {/* Template Grid */}
              <div className="grid grid-cols-2 gap-4">
                {templates.map((template) => (
                  <Card
                    key={template.id}
                    onClick={() => setSelectedTemplate(template)}
                    className={`p-4 cursor-pointer transition-all border-2 ${
                      selectedTemplate.id === template.id
                        ? "border-accent bg-accent/5"
                        : "border-border hover:border-accent/50"
                    }`}
                  >
                    <h3 className="font-bold text-foreground mb-1">{template.name}</h3>
                    <p className="text-xs text-muted-foreground mb-3">{template.description}</p>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <div>Header: {template.headerPosition}</div>
                      <div>Nav: {template.navPosition}</div>
                      <div>Sidebar: {template.sidebarPosition}</div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Preview Section */}
              <Card className="p-6 bg-card border-border">
                <h2 className="text-xl font-bold text-foreground mb-4">Live Preview - {selectedTemplate.name}</h2>
                <div className="border border-border rounded-lg overflow-hidden bg-background">
                  <TemplatePreview />
                </div>
              </Card>

              {/* Template Settings */}
              <Card className="p-6 bg-card border-border">
                <h2 className="text-xl font-bold text-foreground mb-4">Layout Options</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Header Position</label>
                    <select
                      value={selectedTemplate.headerPosition}
                      onChange={(e) => updateTemplate(selectedTemplate.id, { headerPosition: e.target.value as any })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="top">Top</option>
                      <option value="floating">Floating</option>
                      <option value="minimal">Minimal</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Navigation Position</label>
                    <select
                      value={selectedTemplate.navPosition}
                      onChange={(e) => updateTemplate(selectedTemplate.id, { navPosition: e.target.value as any })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="top">Top</option>
                      <option value="side">Side</option>
                      <option value="bottom">Bottom</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Footer Position</label>
                    <select
                      value={selectedTemplate.footerPosition}
                      onChange={(e) => updateTemplate(selectedTemplate.id, { footerPosition: e.target.value as any })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="bottom">Bottom</option>
                      <option value="sticky">Sticky</option>
                      <option value="hidden">Hidden</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Sidebar Position</label>
                    <select
                      value={selectedTemplate.sidebarPosition}
                      onChange={(e) => updateTemplate(selectedTemplate.id, { sidebarPosition: e.target.value as any })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="right">Right</option>
                      <option value="left">Left</option>
                      <option value="hidden">Hidden</option>
                    </select>
                  </div>
                </div>
              </Card>

              {/* Apply Button */}
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-6 text-lg">
                Apply Template to Blog
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
