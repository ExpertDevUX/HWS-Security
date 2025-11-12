"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface ThemeColors {
  primary: string
  accent: string
  background: string
  foreground: string
}

interface ThemeStore {
  colors: ThemeColors
  customCss: string
  setColors: (colors: Partial<ThemeColors>) => void
  setCustomCss: (css: string) => void
  applyTheme: () => void
  resetTheme: () => void
}

const defaultColors: ThemeColors = {
  primary: "oklch(0.25 0.15 245)",
  accent: "oklch(0.65 0.25 45)",
  background: "oklch(0.98 0.01 0)",
  foreground: "oklch(0.15 0.02 245)",
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      colors: defaultColors,
      customCss: "",
      setColors: (newColors) => {
        const updated = { ...get().colors, ...newColors }
        set({ colors: updated })
        get().applyTheme()
      },
      setCustomCss: (css) => {
        set({ customCss: css })
        get().applyTheme()
      },
      applyTheme: () => {
        const { colors, customCss } = get()
        const root = document.documentElement

        Object.entries(colors).forEach(([key, value]) => {
          const cssVarName = `--${key}`
          root.style.setProperty(cssVarName, value)
        })

        let styleElement = document.getElementById("custom-theme-styles")
        if (!styleElement && customCss) {
          styleElement = document.createElement("style")
          styleElement.id = "custom-theme-styles"
          document.head.appendChild(styleElement)
        }
        if (styleElement) {
          styleElement.textContent = customCss
        }
      },
      resetTheme: () => {
        set({ colors: defaultColors, customCss: "" })
        get().applyTheme()
      },
    }),
    {
      name: "theme-storage",
    },
  ),
)
