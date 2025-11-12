"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Move, 
  Trash2, 
  Copy, 
  Settings,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  Palette,
  Layout,
  Type,
  Paintbrush,
  Droplet,
  Sparkles,
  Grid3x3,
  Maximize2,
  Minimize2,
  RotateCcw,
  FlipHorizontal,
  FlipVertical
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface BuilderToolbarProps {
  elements: any[]
  onElementsChange: (elements: any[]) => void
  isPreview: boolean
  selectedElement?: any
  onElementUpdate?: (elementId: string, updates: any) => void
}

export function BuilderToolbar({ elements, onElementsChange, isPreview, selectedElement, onElementUpdate }: BuilderToolbarProps) {
  const [selectedTool, setSelectedTool] = useState("select")
  const [zoom, setZoom] = useState(100)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [showDesignPanel, setShowDesignPanel] = useState(false)

  const tools = [
    { id: "select", name: "Select", icon: Move },
    { id: "text", name: "Text", icon: Type },
    { id: "color", name: "Color", icon: Palette },
    { id: "design", name: "Design", icon: Paintbrush },
    { id: "layout", name: "Layout", icon: Layout },
    { id: "effects", name: "Effects", icon: Sparkles }
  ]

  const zoomLevels = [25, 50, 75, 100, 125, 150, 200]

  const handleColorChange = (color: string) => {
    if (selectedElement && onElementUpdate) {
      onElementUpdate(selectedElement.id, { 
        style: { ...selectedElement.style, color } 
      })
    }
  }

  const handleBackgroundChange = (color: string) => {
    if (selectedElement && onElementUpdate) {
      onElementUpdate(selectedElement.id, { 
        style: { ...selectedElement.style, backgroundColor: color } 
      })
    }
  }

  const handleBorderChange = (color: string) => {
    if (selectedElement && onElementUpdate) {
      onElementUpdate(selectedElement.id, { 
        style: { ...selectedElement.style, borderColor: color } 
      })
    }
  }

  const handleDesignAction = (action: string) => {
    if (selectedElement && onElementUpdate) {
      const updates: any = {}
      switch (action) {
        case 'shadow':
          updates.style = { ...selectedElement.style, boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }
          break
        case 'rounded':
          updates.style = { ...selectedElement.style, borderRadius: '8px' }
          break
        case 'border':
          updates.style = { ...selectedElement.style, border: '2px solid #e5e7eb' }
          break
        case 'gradient':
          updates.style = { ...selectedElement.style, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }
          break
        case 'flip-horizontal':
          updates.style = { ...selectedElement.style, transform: 'scaleX(-1)' }
          break
        case 'flip-vertical':
          updates.style = { ...selectedElement.style, transform: 'scaleY(-1)' }
          break
        case 'rotate':
          updates.style = { ...selectedElement.style, transform: 'rotate(45deg)' }
          break
        case 'reset-transform':
          const { transform, ...restStyle } = selectedElement.style || {}
          updates.style = restStyle
          break
      }
      onElementUpdate(selectedElement.id, updates)
    }
  }

  const predefinedColors = [
    '#000000', '#ffffff', '#ef4444', '#f97316', '#eab308', '#22c55e',
    '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f43f5e', '#78716c'
  ]

  return (
    <div className="border-b border-border bg-card px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {tools.map((tool) => {
            const Icon = tool.icon
            return (
              <Button
                key={tool.id}
                variant={selectedTool === tool.id ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setSelectedTool(tool.id)
                  if (tool.id === 'color') setShowColorPicker(!showColorPicker)
                  if (tool.id === 'design') setShowDesignPanel(!showDesignPanel)
                }}
                className="h-8 w-8 p-0"
                disabled={!selectedElement && ['color', 'design', 'text'].includes(tool.id)}
              >
                <Icon className="w-4 h-4" />
              </Button>
            )
          })}
          
          <div className="w-px h-6 bg-border mx-2" />
          
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={() => handleDesignAction('flip-horizontal')}>
              <FlipHorizontal className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={() => handleDesignAction('flip-vertical')}>
              <FlipVertical className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={() => handleDesignAction('rotate')}>
              <RotateCcw className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={() => handleDesignAction('reset-transform')}>
              <Grid3x3 className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="w-px h-6 bg-border mx-2" />
          
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <AlignLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <AlignCenter className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <AlignRight className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="w-px h-6 bg-border mx-2" />
          
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Bold className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Italic className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Underline className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label className="text-sm text-muted-foreground">Zoom:</Label>
            <Select value={zoom.toString()} onValueChange={(value) => setZoom(parseInt(value))}>
              <SelectTrigger className="w-20 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {zoomLevels.map((level) => (
                  <SelectItem key={level} value={level.toString()}>
                    {level}%
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Copy className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Trash2 className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Color Picker Panel */}
      {showColorPicker && (
        <div className="border-t border-border bg-card px-4 py-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Label className="text-sm text-muted-foreground">Text:</Label>
              <div className="flex gap-1">
                {predefinedColors.map((color) => (
                  <Button
                    key={color}
                    variant="outline"
                    size="sm"
                    className="h-6 w-6 p-0 rounded-full"
                    style={{ backgroundColor: color }}
                    onClick={() => handleColorChange(color)}
                  />
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Label className="text-sm text-muted-foreground">Background:</Label>
              <div className="flex gap-1">
                {predefinedColors.map((color) => (
                  <Button
                    key={color}
                    variant="outline"
                    size="sm"
                    className="h-6 w-6 p-0 rounded-full"
                    style={{ backgroundColor: color }}
                    onClick={() => handleBackgroundChange(color)}
                  />
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Label className="text-sm text-muted-foreground">Border:</Label>
              <div className="flex gap-1">
                {predefinedColors.map((color) => (
                  <Button
                    key={color}
                    variant="outline"
                    size="sm"
                    className="h-6 w-6 p-0 rounded-full"
                    style={{ backgroundColor: color }}
                    onClick={() => handleBorderChange(color)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Design Panel */}
      {showDesignPanel && (
        <div className="border-t border-border bg-card px-4 py-3">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDesignAction('shadow')}
              className="flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Shadow
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDesignAction('rounded')}
              className="flex items-center gap-2"
            >
              <Maximize2 className="w-4 h-4" />
              Rounded
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDesignAction('border')}
              className="flex items-center gap-2"
            >
              <Grid3x3 className="w-4 h-4" />
              Border
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDesignAction('gradient')}
              className="flex items-center gap-2"
            >
              <Droplet className="w-4 h-4" />
              Gradient
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}