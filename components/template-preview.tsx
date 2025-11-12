"use client"

import type React from "react"

import { useTemplateStore } from "@/lib/template-store"

export default function TemplatePreview() {
  const { selectedTemplate } = useTemplateStore()

  const previewStyle = {
    "--primary": selectedTemplate.colors.primary,
    "--accent": selectedTemplate.colors.accent,
    "--background": selectedTemplate.colors.background,
    "--foreground": selectedTemplate.colors.foreground,
  } as React.CSSProperties

  const getHeaderClass = () => {
    switch (selectedTemplate.headerPosition) {
      case "floating":
        return "fixed top-4 left-4 right-4 z-50 rounded-lg shadow-lg"
      case "minimal":
        return "static bg-opacity-80"
      default:
        return "sticky top-0 z-50"
    }
  }

  const getNavClass = () => {
    switch (selectedTemplate.navPosition) {
      case "side":
        return "flex flex-row"
      case "bottom":
        return "flex flex-col-reverse"
      default:
        return "flex flex-col"
    }
  }

  const getSidebarClass = () => {
    if (selectedTemplate.sidebarPosition === "hidden") return "hidden"
    return selectedTemplate.sidebarPosition === "left" ? "order-first" : "order-last"
  }

  return (
    <div style={previewStyle as any} className="w-full space-y-4">
      {/* Preview Header */}
      <div className={`${getHeaderClass()} bg-[var(--primary)]`}>
        <div className="px-4 py-3 text-white text-sm font-medium">Header - {selectedTemplate.headerPosition}</div>
      </div>

      {/* Preview Content Area */}
      <div className={`flex gap-4 p-4 ${getNavClass()}`}>
        {/* Sidebar Preview */}
        {selectedTemplate.sidebarPosition !== "hidden" && (
          <div
            className={`w-32 bg-[var(--background)] border-2 border-dashed border-[var(--accent)] rounded p-2 ${getSidebarClass()}`}
          >
            <div className="text-xs text-[var(--foreground)] font-medium">Sidebar</div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 bg-[var(--background)] border-2 border-dashed border-[var(--accent)] rounded p-4">
          <div className="text-sm font-medium text-[var(--foreground)] mb-2">Main Content Area</div>
          <div className="h-24 bg-[var(--accent)] bg-opacity-20 rounded"></div>
        </div>
      </div>

      {/* Preview Footer */}
      <div
        className={`bg-[var(--primary)] text-white text-xs py-2 px-4 text-center ${
          selectedTemplate.footerPosition === "sticky" ? "sticky bottom-0" : "static"
        }`}
      >
        Footer - {selectedTemplate.footerPosition}
      </div>
    </div>
  )
}
