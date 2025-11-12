"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { builderTemplates, availableWidgets } from "./builder-templates"
import { 
  Type, 
  Heading, 
  Image, 
  Square, 
  Grid3x3, 
  Columns, 
  Rows,
  LayoutGrid,
  List,
  Search,
  Calendar,
  User,
  Tag,
  MessageSquare,
  Star,
  LayoutTemplate
} from "lucide-react"

interface BuilderSidebarProps {
  onAddElement: (element: any) => void
}

export function BuilderSidebar({ onAddElement }: BuilderSidebarProps) {
  const elements = [
    {
      category: "Templates",
      items: [
        { type: "hero", name: "Hero Section", icon: LayoutTemplate, description: "Full-width hero with heading and CTA" },
        { type: "features", name: "Features Grid", icon: LayoutTemplate, description: "Grid layout for showcasing features" }
      ]
    },
    {
      category: "Basic Elements",
      items: [
        { type: "heading", name: "Heading", icon: Heading, description: "Add a heading" },
        { type: "text", name: "Text Block", icon: Type, description: "Add text content" },
        { type: "image", name: "Image", icon: Image, description: "Add an image" },
        { type: "button", name: "Button", icon: Square, description: "Add a button" }
      ]
    },
    {
      category: "Layout Elements",
      items: [
        { type: "container", name: "Container", icon: LayoutGrid, description: "Content container" },
        { type: "row", name: "Row", icon: Rows, description: "Horizontal layout" },
        { type: "column", name: "Column", icon: Columns, description: "Vertical layout" },
        { type: "grid", name: "Grid", icon: Grid3x3, description: "Grid layout" }
      ]
    },
    {
      category: "Widgets",
      items: [
        { type: "widget-recent-posts", name: "Recent Posts", icon: List, description: "Display recent blog posts" },
        { type: "widget-search-bar", name: "Search Bar", icon: Search, description: "Add search functionality" },
        { type: "widget-calendar", name: "Calendar", icon: Calendar, description: "Show calendar widget" },
        { type: "widget-user-profile", name: "User Profile", icon: User, description: "User profile widget" },
        { type: "widget-categories", name: "Categories", icon: Tag, description: "Category list" },
        { type: "widget-comments", name: "Recent Comments", icon: MessageSquare, description: "Recent comments" },
        { type: "widget-popular-posts", name: "Popular Posts", icon: Star, description: "Popular posts widget" }
      ]
    }
  ]

  const handleDragStart = (e: React.DragEvent, elementType: string) => {
    let elementData

    // Check if it's a template
    if (builderTemplates[elementType]) {
      elementData = {
        type: 'template',
        template: elementType,
        elements: builderTemplates[elementType].elements
      }
    }
    // Check if it's a widget (starts with widget-)
    else if (elementType.startsWith('widget-')) {
      const widgetKey = elementType.replace('widget-', '')
      const widget = availableWidgets[widgetKey]
      if (widget) {
        elementData = {
          type: 'widget',
          widgetType: widgetKey,
          content: widget.content,
          settings: widget.settings
        }
      }
    }
    // Regular element
    else {
      elementData = {
        type: elementType,
        id: `${elementType}-${Date.now()}`,
        content: getDefaultContent ? getDefaultContent(elementType) : {},
        settings: getDefaultSettings ? getDefaultSettings(elementType) : {}
      }
    }

    e.dataTransfer.setData("application/json", JSON.stringify(elementData))
    e.dataTransfer.effectAllowed = "copy"
  }

  return (
    <div className="w-80 border-r border-border bg-card">
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Elements</h2>
        <p className="text-sm text-muted-foreground">Drag elements to canvas</p>
      </div>
      
      <ScrollArea className="flex-1 h-[calc(100vh-200px)]">
        <div className="p-4 space-y-6">
          {elements.map((category) => (
            <div key={category.category} className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                {category.category}
              </h3>
              <div className="space-y-2">
                {category.items.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.type + item.name}
                      draggable
                      onDragStart={(e) => handleDragStart(e, item.type)}
                      className="p-3 bg-background rounded-lg border border-border cursor-grab hover:border-accent hover:bg-accent/5 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                          <Icon className="w-4 h-4 text-accent" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-foreground">{item.name}</h4>
                          <p className="text-xs text-muted-foreground truncate">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border space-y-2">
        <Button variant="outline" className="w-full" size="sm">
          <span className="text-xs">Import Template</span>
        </Button>
        <Button variant="outline" className="w-full" size="sm">
          <span className="text-xs">Save as Template</span>
        </Button>
      </div>
    </div>
  )
}