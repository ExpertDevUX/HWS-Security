import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface ThemeCustomization {
  id: string
  name: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  foregroundColor: string
  borderColor: string
  headerBg: string
  headerText: string
  footerBg: string
  footerText: string
  fontFamily: string
  fontSize: number
  borderRadius: number
  customCSS: string
  fontWeight: string
  lineHeight: number
  letterSpacing: string
  textTransform: string
  fontStyle: string
}

export interface MenuCustomization {
  id: string
  label: string
  url: string
  icon?: string
  target?: "_blank" | "_self"
  order: number
}

export interface SidebarWidget {
  id: string
  type: "categories" | "recentPosts" | "newsletter" | "html" | "search" | "tags"
  title: string
  enabled: boolean
  order: number
  customHTML?: string
  settings?: Record<string, any>
}

interface ThemeCustomizeStore {
  themes: ThemeCustomization[]
  selectedTheme: ThemeCustomization
  menuItems: MenuCustomization[]
  sidebarWidgets: SidebarWidget[]

  addTheme: (theme: ThemeCustomization) => void
  updateTheme: (id: string, updates: Partial<ThemeCustomization>) => void
  deleteTheme: (id: string) => void
  setSelectedTheme: (theme: ThemeCustomization) => void

  addMenuItem: (item: MenuCustomization) => void
  updateMenuItem: (id: string, updates: Partial<MenuCustomization>) => void
  deleteMenuItem: (id: string) => void
  reorderMenuItems: (items: MenuCustomization[]) => void

  addSidebarWidget: (widget: SidebarWidget) => void
  updateSidebarWidget: (id: string, updates: Partial<SidebarWidget>) => void
  deleteSidebarWidget: (id: string) => void
  reorderSidebarWidgets: (widgets: SidebarWidget[]) => void
}

const defaultTheme: ThemeCustomization = {
  id: "default",
  name: "Default Theme",
  primaryColor: "#1e3a8a",
  secondaryColor: "#ea580c",
  accentColor: "#ea580c",
  backgroundColor: "#ffffff",
  foregroundColor: "#1f2937",
  borderColor: "#e5e7eb",
  headerBg: "#ffffff",
  headerText: "#1f2937",
  footerBg: "#1f2937",
  footerText: "#ffffff",
  fontFamily: "system-ui, -apple-system, sans-serif",
  fontSize: 16,
  borderRadius: 8,
  customCSS: "",
  fontWeight: "400",
  lineHeight: 1.5,
  letterSpacing: "normal",
  textTransform: "none",
  fontStyle: "normal",
}

const defaultMenuItems: MenuCustomization[] = [
  { id: "1", label: "Home", url: "/", order: 0 },
  { id: "2", label: "Blog", url: "/blog", order: 1 },
  { id: "3", label: "Resources", url: "/resources", order: 2 },
  { id: "4", label: "About", url: "/about", order: 3 },
  { id: "5", label: "Contact", url: "/contact", order: 4 },
]

const defaultSidebarWidgets: SidebarWidget[] = [
  { id: "1", type: "search", title: "Search", enabled: true, order: 0 },
  { id: "2", type: "categories", title: "Categories", enabled: true, order: 1 },
  { id: "3", type: "recentPosts", title: "Recent Posts", enabled: true, order: 2 },
  { id: "4", type: "newsletter", title: "Newsletter", enabled: true, order: 3 },
  { id: "5", type: "tags", title: "Tags", enabled: true, order: 4 },
]

export const useThemeCustomizeStore = create<ThemeCustomizeStore>()(
  persist(
    (set, get) => ({
      themes: [defaultTheme],
      selectedTheme: defaultTheme,
      menuItems: defaultMenuItems,
      sidebarWidgets: defaultSidebarWidgets,

      addTheme: (theme) => set({ themes: [...get().themes, theme] }),
      updateTheme: (id, updates) =>
        set({
          themes: get().themes.map((t) => (t.id === id ? { ...t, ...updates } : t)),
          selectedTheme: get().selectedTheme.id === id ? { ...get().selectedTheme, ...updates } : get().selectedTheme,
        }),
      deleteTheme: (id) => set({ themes: get().themes.filter((t) => t.id !== id) }),
      setSelectedTheme: (theme) => set({ selectedTheme: theme }),

      addMenuItem: (item) => set({ menuItems: [...get().menuItems, item] }),
      updateMenuItem: (id, updates) =>
        set({ menuItems: get().menuItems.map((m) => (m.id === id ? { ...m, ...updates } : m)) }),
      deleteMenuItem: (id) => set({ menuItems: get().menuItems.filter((m) => m.id !== id) }),
      reorderMenuItems: (items) => set({ menuItems: items }),

      addSidebarWidget: (widget) => set({ sidebarWidgets: [...get().sidebarWidgets, widget] }),
      updateSidebarWidget: (id, updates) =>
        set({ sidebarWidgets: get().sidebarWidgets.map((w) => (w.id === id ? { ...w, ...updates } : w)) }),
      deleteSidebarWidget: (id) => set({ sidebarWidgets: get().sidebarWidgets.filter((w) => w.id !== id) }),
      reorderSidebarWidgets: (widgets) => set({ sidebarWidgets: widgets }),
    }),
    {
      name: "theme-customize-storage",
    },
  ),
)
