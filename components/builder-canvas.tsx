"use client"

import { useState, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2, Move, Copy, Settings } from "lucide-react"
import { BuilderElement } from "@/components/builder-element"
import { BuilderDropZone } from "@/components/builder-drop-zone"
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog"

interface BuilderCanvasProps {
  elements: any[]
  onElementsChange: (elements: any[]) => void
  isPreview: boolean
  selectedElement?: any
  onElementSelect?: (element: any) => void
}

export function BuilderCanvas({ elements, onElementsChange, isPreview, selectedElement, onElementSelect }: BuilderCanvasProps) {
  const [draggedElement, setDraggedElement] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; elementId: string | null }>({ isOpen: false, elementId: null })
  const canvasRef = useRef<HTMLDivElement>(null)

  const handleElementClick = (elementId: string) => {
    if (!isPreview && onElementSelect) {
      const element = elements.find(el => el.id === elementId)
      onElementSelect(element)
    }
  }

  const handleElementDelete = (elementId: string) => {
    setDeleteConfirm({ isOpen: true, elementId })
  }

  const confirmDelete = () => {
    if (deleteConfirm.elementId) {
      onElementsChange(elements.filter(el => el.id !== deleteConfirm.elementId))
      if (onElementSelect) onElementSelect(null)
    }
    setDeleteConfirm({ isOpen: false, elementId: null })
  }

  const handleElementDuplicate = (elementId: string) => {
    const element = elements.find(el => el.id === elementId)
    if (element) {
      const newElement = {
        ...element,
        id: `${element.type}-${Date.now()}`,
        x: element.x + 20,
        y: element.y + 20
      }
      onElementsChange([...elements, newElement])
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    
    const data = e.dataTransfer.getData("application/json")
    if (!data) {
      // fallback to legacy elementType
      const elementType = e.dataTransfer.getData("elementType")
      if (!elementType) return

      const rect = canvasRef.current?.getBoundingClientRect()
      const x = e.clientX - (rect?.left || 0)
      const y = e.clientY - (rect?.top || 0)

      const newElement = {
        id: `${elementType}-${Date.now()}`,
        type: elementType,
        x: Math.max(0, x - 50),
        y: Math.max(0, y - 25),
        width: 200,
        height: 100,
        content: getDefaultContent(elementType),
        settings: getDefaultSettings(elementType)
      }

      onElementsChange([...elements, newElement])
      setDraggedElement(null)
      return
    }
    
    try {
      const elementData = JSON.parse(data)
      
      const rect = canvasRef.current?.getBoundingClientRect()
      const x = e.clientX - (rect?.left || 0)
      const y = e.clientY - (rect?.top || 0)
      
      // Handle template insertion
      if (elementData.type === 'template') {
        const templateElements = elementData.elements.map((el: any) => ({
          ...el,
          id: `${el.id}-${Date.now()}`,
          x: el.x === 'auto' ? x : el.x + x,
          y: el.y + y
        }))
        onElementsChange([...elements, ...templateElements])
        return
      }
      
      // Handle widget insertion
      if (elementData.type === 'widget') {
        const newElement = {
          id: `${elementData.widgetType}-${Date.now()}`,
          type: 'widget',
          x,
          y,
          width: 250,
          height: 200,
          content: elementData.content,
          settings: elementData.settings
        }
        onElementsChange([...elements, newElement])
        return
      }
      
      // Handle regular element insertion
      const newElement = {
        id: `${elementData.type}-${Date.now()}`,
        type: elementData.type,
        x,
        y,
        width: 200,
        height: 100,
        content: elementData.content || getDefaultContent(elementData.type),
        settings: elementData.settings || getDefaultSettings(elementData.type)
      }
      
      onElementsChange([...elements, newElement])
    } catch (error) {
      console.error('Error parsing drop data:', error)
    }
    setDraggedElement(null)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const getDefaultContent = (type: string) => {
    switch (type) {
      case 'heading':
        return { text: 'Heading Text', level: 1 }
      case 'text':
        return { text: 'This is a text block. You can edit this content.' }
      case 'image':
        return { src: '/placeholder.jpg', alt: 'Image', caption: '' }
      case 'button':
        return { text: 'Click Me', link: '#', variant: 'primary' }
      case 'container':
        return { backgroundColor: '#ffffff', padding: '20px' }
      case 'row':
        return { columns: 2, gap: '20px' }
      case 'column':
        return { width: '100%', backgroundColor: '#ffffff' }
      case 'widget':
        return { widgetType: 'recent-posts', title: 'Recent Posts' }
      default:
        return { text: 'New Element' }
    }
  }

  const getDefaultSettings = (type: string) => {
    return {
      margin: { top: '10px', right: '10px', bottom: '10px', left: '10px' },
      padding: { top: '10px', right: '10px', bottom: '10px', left: '10px' },
      backgroundColor: 'transparent',
      border: { width: '0px', style: 'none', color: '#000000', radius: '0px' },
      shadow: 'none',
      animation: 'none'
    }
  }

  return (
    <div className="flex-1 p-4 bg-muted/30">
      <div
        ref={canvasRef}
        className={`relative min-h-[600px] bg-white rounded-lg border-2 border-dashed ${
          isPreview ? 'border-transparent' : 'border-border hover:border-accent'
        } transition-colors`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => !isPreview && onElementSelect && onElementSelect(null)}
      >
        {elements.length === 0 && !isPreview && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-lg font-semibold mb-2">Start Building Your Page</h3>
              <p className="text-sm">Drag elements from the sidebar to start creating your page</p>
            </div>
          </div>
        )}

        {elements.length === 0 && isPreview && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <div className="text-4xl mb-4">👀</div>
              <h3 className="text-lg font-semibold mb-2">Preview Mode</h3>
              <p className="text-sm">Add some elements to see your page in preview mode</p>
            </div>
          </div>
        )}

        {elements.map((element) => (
          <BuilderElement
            key={element.id}
            element={element}
            isSelected={selectedElement === element.id}
            isPreview={isPreview}
            onClick={() => handleElementClick(element.id)}
            onDelete={() => handleElementDelete(element.id)}
            onDuplicate={() => handleElementDuplicate(element.id)}
            onUpdate={(updatedElement) => {
              onElementsChange(elements.map(el => 
                el.id === element.id ? updatedElement : el
              ))
            }}
          />
        ))}

        {!isPreview && (
          <BuilderDropZone
            onDrop={handleDrop}
            isActive={draggedElement !== null}
          />
        )}
      </div>

      <ConfirmationDialog
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, elementId: null })}
        onConfirm={confirmDelete}
        title="Are you sure?"
        description="This action cannot be undone. This will permanently delete the element."
        type="danger"
        confirmText="Delete"
      />
    </div>
  )
}