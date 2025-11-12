"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Trash2, Move, Copy, Settings, Edit3 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface BuilderElementProps {
  element: any
  isSelected: boolean
  isPreview: boolean
  onClick: () => void
  onDelete: () => void
  onDuplicate: () => void
  onUpdate: (element: any) => void
}

export function BuilderElement({
  element,
  isSelected,
  isPreview,
  onClick,
  onDelete,
  onDuplicate,
  onUpdate
}: BuilderElementProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(element.content)

  const handleDoubleClick = () => {
    if (!isPreview && (element.type === 'text' || element.type === 'heading')) {
      setIsEditing(true)
    }
  }

  const handleSaveEdit = () => {
    onUpdate({
      ...element,
      content: editContent
    })
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setEditContent(element.content)
    setIsEditing(false)
  }

  const renderWidget = (widgetType: string, content: any) => {
    switch (widgetType) {
      case 'recent-posts':
        return (
          <div className="p-4 bg-white rounded-lg border">
            <h3 className="text-lg font-semibold mb-3">{content.title || 'Recent Posts'}</h3>
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border-b pb-2 last:border-b-0">
                  <h4 className="text-sm font-medium">Sample Blog Post {i}</h4>
                  <p className="text-xs text-gray-500 mt-1">March {i}, 2024</p>
                </div>
              ))}
            </div>
          </div>
        )

      case 'search-bar':
        return (
          <div className="p-4 bg-white rounded-lg border">
            <h3 className="text-lg font-semibold mb-3">Search</h3>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder={content.placeholder || 'Search...'}
                className="flex-1 px-3 py-2 border rounded-md text-sm"
                readOnly
              />
              <button className="px-4 py-2 bg-blue-500 text-white rounded-md text-sm">
                {content.buttonText || 'Search'}
              </button>
            </div>
          </div>
        )

      case 'calendar':
        return (
          <div className="p-4 bg-white rounded-lg border">
            <h3 className="text-lg font-semibold mb-3">{content.title || 'Calendar'}</h3>
            <div className="text-center">
              <div className="text-2xl mb-2">📅</div>
              <p className="text-sm text-gray-600">Calendar Widget</p>
            </div>
          </div>
        )

      case 'user-profile':
        return (
          <div className="p-4 bg-white rounded-lg border">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                👤
              </div>
              <div>
                <h4 className="font-semibold">{content.userName || 'John Doe'}</h4>
                <p className="text-sm text-gray-600">{content.userBio || 'Web Developer'}</p>
              </div>
            </div>
          </div>
        )

      case 'categories':
        return (
          <div className="p-4 bg-white rounded-lg border">
            <h3 className="text-lg font-semibold mb-3">{content.title || 'Categories'}</h3>
            <div className="space-y-1">
              {(content.categories || []).map((cat: any, index: number) => (
                <div key={index} className="flex justify-between items-center py-1">
                  <span className="text-sm">{cat.name}</span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">{cat.count}</span>
                </div>
              ))}
            </div>
          </div>
        )

      case 'popular-posts':
        return (
          <div className="p-4 bg-white rounded-lg border">
            <h3 className="text-lg font-semibold mb-3">{content.title || 'Popular Posts'}</h3>
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border-b pb-2 last:border-b-0">
                  <h4 className="text-sm font-medium">Popular Post {i}</h4>
                  <p className="text-xs text-gray-500 mt-1">⭐ 4.{i}k views</p>
                </div>
              ))}
            </div>
          </div>
        )

      case 'newsletter':
        return (
          <div className="p-4 bg-gray-50 rounded-lg border">
            <h3 className="text-lg font-semibold mb-2">{content.title || 'Newsletter'}</h3>
            <p className="text-sm text-gray-600 mb-3">{content.description || 'Subscribe to our newsletter'}</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={content.placeholder || 'Enter your email'}
                className="flex-1 px-3 py-2 border rounded-md text-sm"
                readOnly
              />
              <button className="px-4 py-2 bg-blue-500 text-white rounded-md text-sm">
                {content.buttonText || 'Subscribe'}
              </button>
            </div>
          </div>
        )

      case 'comments':
        return (
          <div className="p-4 bg-white rounded-lg border">
            <h3 className="text-lg font-semibold mb-3">{content.title || 'Recent Comments'}</h3>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs">
                    👤
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">This is a sample comment {i}</p>
                    <p className="text-xs text-gray-500">User {i} • 2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      default:
        return (
          <div className="p-4 bg-white rounded-lg border">
            <div className="text-center">
              <div className="text-2xl mb-2">❓</div>
              <p className="text-sm text-gray-600">Unknown Widget: {widgetType}</p>
            </div>
          </div>
        )
    }
  }

  const renderElement = () => {
    const baseClasses = `absolute cursor-pointer transition-all ${
      isSelected ? 'ring-2 ring-accent ring-opacity-50' : ''
    } ${isPreview ? 'pointer-events-none' : ''}`

    const style = {
      left: element.x,
      top: element.y,
      width: element.width,
      height: element.height,
      ...element.settings
    }

    switch (element.type) {
      case 'heading':
        const HeadingTag = `h${element.content.level || 1}` as keyof JSX.IntrinsicElements
        return (
          <div
            className={baseClasses}
            style={style}
            onClick={onClick}
            onDoubleClick={handleDoubleClick}
          >
            {isEditing ? (
              <div className="p-2 bg-white border border-accent rounded">
                <Input
                  value={editContent.text}
                  onChange={(e) => setEditContent({ ...editContent, text: e.target.value })}
                  className="mb-2"
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSaveEdit}>Save</Button>
                  <Button size="sm" variant="outline" onClick={handleCancelEdit}>Cancel</Button>
                </div>
              </div>
            ) : (
              <HeadingTag className="m-0 p-2">
                {element.content.text || 'Heading Text'}
              </HeadingTag>
            )}
          </div>
        )

      case 'text':
        return (
          <div
            className={baseClasses}
            style={style}
            onClick={onClick}
            onDoubleClick={handleDoubleClick}
          >
            {isEditing ? (
              <div className="p-2 bg-white border border-accent rounded">
                <Textarea
                  value={editContent.text}
                  onChange={(e) => setEditContent({ ...editContent, text: e.target.value })}
                  className="mb-2"
                  rows={3}
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSaveEdit}>Save</Button>
                  <Button size="sm" variant="outline" onClick={handleCancelEdit}>Cancel</Button>
                </div>
              </div>
            ) : (
              <div className="p-2">
                {element.content.text || 'This is a text block. You can edit this content.'}
              </div>
            )}
          </div>
        )

      case 'image':
        return (
          <div
            className={baseClasses}
            style={style}
            onClick={onClick}
          >
            <div className="p-2">
              <img
                src={element.content.src || '/placeholder.jpg'}
                alt={element.content.alt || 'Image'}
                className="w-full h-auto rounded"
              />
              {element.content.caption && (
                <p className="text-sm text-muted-foreground mt-2 text-center">
                  {element.content.caption}
                </p>
              )}
            </div>
          </div>
        )

      case 'button':
        return (
          <div
            className={baseClasses}
            style={style}
            onClick={onClick}
          >
            <div className="p-2">
              <button
                className={`px-4 py-2 rounded-md font-medium ${
                  element.content.variant === 'primary' 
                    ? 'bg-accent text-accent-foreground hover:bg-accent/90' 
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {element.content.text || 'Click Me'}
              </button>
            </div>
          </div>
        )

      case 'container':
        return (
          <div
            className={baseClasses}
            style={{
              ...style,
              backgroundColor: element.content.backgroundColor || '#ffffff',
              padding: element.content.padding || '20px',
              borderRadius: '8px'
            }}
            onClick={onClick}
          >
            <div className="text-center text-muted-foreground">
              <div className="text-2xl mb-2">📦</div>
              <p className="text-sm">Container</p>
            </div>
          </div>
        )

      case 'row':
        return (
          <div
            className={baseClasses}
            style={{
              ...style,
              display: 'flex',
              gap: element.content.gap || '20px'
            }}
            onClick={onClick}
          >
            {Array.from({ length: element.content.columns || 2 }).map((_, index) => (
              <div key={index} className="flex-1 border-2 border-dashed border-border rounded p-4">
                <div className="text-center text-muted-foreground">
                  <div className="text-lg mb-1">📊</div>
                  <p className="text-xs">Column {index + 1}</p>
                </div>
              </div>
            ))}
          </div>
        )

      case 'column':
        return (
          <div
            className={baseClasses}
            style={{
              ...style,
              backgroundColor: element.content.backgroundColor || '#f9f9f9',
              borderRadius: '4px',
              padding: '15px'
            }}
            onClick={onClick}
          >
            <div className="text-center text-muted-foreground">
              <div className="text-lg mb-1">📋</div>
              <p className="text-xs">Column</p>
            </div>
          </div>
        )

      case 'widget':
        return renderWidget(element.content.widgetType, element.content)

      default:
        return (
          <div
            className={baseClasses}
            style={style}
            onClick={onClick}
          >
            <div className="p-2">
              {element.content.text || 'Element'}
            </div>
          </div>
        )
    }
  }

  return (
    <>
      {renderElement()}
      
      {!isPreview && isSelected && (
        <div
          className="absolute z-10 flex gap-1 p-1 bg-accent rounded-lg shadow-lg"
          style={{
            left: element.x,
            top: element.y - 40
          }}
        >
          <Button
            size="sm"
            variant="ghost"
            className="h-6 w-6 p-0 text-white hover:text-accent"
            onClick={(e) => {
              e.stopPropagation()
              setIsEditing(true)
            }}
          >
            <Edit3 className="w-3 h-3" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-6 w-6 p-0 text-white hover:text-accent"
            onClick={(e) => {
              e.stopPropagation()
              onDuplicate()
            }}
          >
            <Copy className="w-3 h-3" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-6 w-6 p-0 text-white hover:text-accent"
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      )}
    </>
  )
}