"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface TemplateLayout {
  id: string
  name: string
  description: string
  headerPosition: "top" | "floating" | "minimal"
  navPosition: "top" | "side" | "bottom"
  footerPosition: "bottom" | "sticky" | "hidden"
  sidebarPosition: "right" | "left" | "hidden"
  colors: {
    primary: string
    accent: string
    background: string
    foreground: string
  }
}

export interface BlogLayout {
  id: string
  name: string
  columns: number
  mainPosition: "left" | "center" | "right"
  sidebarPosition: "left" | "right" | "hidden"
  contentWidth: "narrow" | "medium" | "wide"
}

interface TemplateStore {
  templates: TemplateLayout[]
  selectedTemplate: TemplateLayout
  blogLayouts: BlogLayout[]
  selectedBlogLayout: BlogLayout
  setSelectedTemplate: (template: TemplateLayout) => void
  addTemplate: (template: TemplateLayout) => void
  updateTemplate: (id: string, updates: Partial<TemplateLayout>) => void
  deleteTemplate: (id: string) => void
  setSelectedBlogLayout: (layout: BlogLayout) => void
}

const defaultTemplates: TemplateLayout[] = [
  {
    id: "modern",
    name: "Modern Clean",
    description: "Clean modern layout with floating header",
    headerPosition: "floating",
    navPosition: "top",
    footerPosition: "bottom",
    sidebarPosition: "right",
    colors: {
      primary: "oklch(0.25 0.15 245)",
      accent: "oklch(0.65 0.25 45)",
      background: "oklch(0.98 0.01 0)",
      foreground: "oklch(0.15 0.02 245)",
    },
  },
  {
    id: "professional",
    name: "Professional",
    description: "Traditional layout with sticky header",
    headerPosition: "top",
    navPosition: "top",
    footerPosition: "sticky",
    sidebarPosition: "left",
    colors: {
      primary: "oklch(0.30 0.10 250)",
      accent: "oklch(0.60 0.20 40)",
      background: "oklch(0.99 0.00 0)",
      foreground: "oklch(0.10 0.02 250)",
    },
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Minimal design without sidebar",
    headerPosition: "minimal",
    navPosition: "top",
    footerPosition: "bottom",
    sidebarPosition: "hidden",
    colors: {
      primary: "oklch(0.20 0.08 240)",
      accent: "oklch(0.70 0.30 50)",
      background: "oklch(0.99 0.01 0)",
      foreground: "oklch(0.20 0.01 240)",
    },
  },
  {
    id: "dark-tech",
    name: "Dark Tech",
    description: "Dark tech-focused layout",
    headerPosition: "floating",
    navPosition: "side",
    footerPosition: "bottom",
    sidebarPosition: "hidden",
    colors: {
      primary: "oklch(0.15 0.12 250)",
      accent: "oklch(0.70 0.35 45)",
      background: "oklch(0.08 0.01 240)",
      foreground: "oklch(0.95 0.01 0)",
    },
  },
]

const defaultBlogLayouts: BlogLayout[] = [
  {
    id: "2col-right",
    name: "2 Columns (Right Sidebar)",
    columns: 2,
    mainPosition: "left",
    sidebarPosition: "right",
    contentWidth: "medium",
  },
  {
    id: "2col-left",
    name: "2 Columns (Left Sidebar)",
    columns: 2,
    mainPosition: "right",
    sidebarPosition: "left",
    contentWidth: "medium",
  },
  {
    id: "3col",
    name: "3 Columns",
    columns: 3,
    mainPosition: "center",
    sidebarPosition: "hidden",
    contentWidth: "medium",
  },
  {
    id: "4col",
    name: "4 Columns",
    columns: 4,
    mainPosition: "center",
    sidebarPosition: "hidden",
    contentWidth: "narrow",
  },
  {
    id: "main-right",
    name: "Main Left, Sidebar Right",
    columns: 2,
    mainPosition: "left",
    sidebarPosition: "right",
    contentWidth: "wide",
  },
  {
    id: "sidebar-left",
    name: "Sidebar Left, Main Right",
    columns: 2,
    mainPosition: "right",
    sidebarPosition: "left",
    contentWidth: "wide",
  },
]

export const useTemplateStore = create<TemplateStore>()(
  persist(
    (set, get) => ({
      templates: defaultTemplates,
      selectedTemplate: defaultTemplates[0],
      blogLayouts: defaultBlogLayouts,
      selectedBlogLayout: defaultBlogLayouts[0],
      setSelectedTemplate: (template) => set({ selectedTemplate: template }),
      addTemplate: (template) => set({ templates: [...get().templates, template] }),
      updateTemplate: (id, updates) =>
        set({
          templates: get().templates.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        }),
      deleteTemplate: (id) => set({ templates: get().templates.filter((t) => t.id !== id) }),
      setSelectedBlogLayout: (layout) => set({ selectedBlogLayout: layout }),
    }),
    {
      name: "template-storage",
    },
  ),
)
