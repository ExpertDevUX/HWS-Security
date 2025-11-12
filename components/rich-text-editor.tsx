"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Heading2,
  Heading3,
  LinkIcon,
  Quote,
  Code,
  ImageIcon,
  Eye,
  EyeOff,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from "lucide-react"

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
}

export default function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  const [showPreview, setShowPreview] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const insertHTML = (tag: string, content = "") => {
    const textarea = document.getElementById("editor") as HTMLTextAreaElement
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selected = value.substring(start, end) || "text"
    const before = value.substring(0, start)
    const after = value.substring(end)

    let newContent = ""
    switch (tag) {
      case "bold":
        newContent = before + `<strong>${selected}</strong>` + after
        break
      case "italic":
        newContent = before + `<em>${selected}</em>` + after
        break
      case "underline":
        newContent = before + `<u>${selected}</u>` + after
        break
      case "h2":
        newContent = before + `<h2>${selected}</h2>` + after
        break
      case "h3":
        newContent = before + `<h3>${selected}</h3>` + after
        break
      case "ul":
        newContent = before + `<ul><li>${selected}</li></ul>` + after
        break
      case "ol":
        newContent = before + `<ol><li>${selected}</li></ol>` + after
        break
      case "quote":
        newContent = before + `<blockquote>${selected}</blockquote>` + after
        break
      case "code":
        newContent = before + `<code>${selected}</code>` + after
        break
      case "link":
        newContent = before + `<a href="https://example.com">${selected}</a>` + after
        break
      case "image":
        newContent = before + `<img src="${content}" alt="image" style="max-width: 100%; height: auto;" />` + after
        break
      case "align-left":
        newContent = before + `<div style="text-align: left;">${selected}</div>` + after
        break
      case "align-center":
        newContent = before + `<div style="text-align: center;">${selected}</div>` + after
        break
      case "align-right":
        newContent = before + `<div style="text-align: right;">${selected}</div>` + after
        break
      default:
        newContent = value
    }
    onChange(newContent)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const base64 = event.target?.result as string
        insertHTML("image", base64)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap bg-muted p-3 rounded-lg">
        <div className="flex gap-2 flex-wrap border-r border-border pr-2">
          <Button size="sm" variant="outline" onClick={() => insertHTML("bold", value)} title="Bold">
            <Bold className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => insertHTML("italic", value)} title="Italic">
            <Italic className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => insertHTML("underline", value)} title="Underline">
            <Underline className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex gap-2 flex-wrap border-r border-border pr-2">
          <Button size="sm" variant="outline" onClick={() => insertHTML("h2", value)} title="Heading 2">
            <Heading2 className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => insertHTML("h3", value)} title="Heading 3">
            <Heading3 className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex gap-2 flex-wrap border-r border-border pr-2">
          <Button size="sm" variant="outline" onClick={() => insertHTML("ul", value)} title="Bullet List">
            <List className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => insertHTML("ol", value)} title="Ordered List">
            <ListOrdered className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex gap-2 flex-wrap border-r border-border pr-2">
          <Button size="sm" variant="outline" onClick={() => insertHTML("quote", value)} title="Quote">
            <Quote className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => insertHTML("code", value)} title="Code">
            <Code className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex gap-2 flex-wrap border-r border-border pr-2">
          <Button size="sm" variant="outline" onClick={() => insertHTML("link", value)} title="Link">
            <LinkIcon className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => fileInputRef.current?.click()} title="Insert Image">
            <ImageIcon className="w-4 h-4" />
          </Button>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </div>

        <div className="flex gap-2 flex-wrap border-r border-border pr-2">
          <Button size="sm" variant="outline" onClick={() => insertHTML("align-left", value)} title="Align Left">
            <AlignLeft className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => insertHTML("align-center", value)} title="Align Center">
            <AlignCenter className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => insertHTML("align-right", value)} title="Align Right">
            <AlignRight className="w-4 h-4" />
          </Button>
        </div>

        <Button size="sm" variant="outline" onClick={() => setShowPreview(!showPreview)} className="ml-auto">
          {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          {showPreview ? "Edit" : "Preview"}
        </Button>
      </div>

      {showPreview ? (
        <div className="min-h-96 p-4 border border-border rounded-lg bg-background prose prose-sm max-w-none">
          <div dangerouslySetInnerHTML={{ __html: value }} />
        </div>
      ) : (
        <textarea
          id="editor"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write your blog content here... (HTML supported)"
          className="w-full min-h-96 p-4 border border-border rounded-lg bg-background text-foreground font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        />
      )}
    </div>
  )
}
