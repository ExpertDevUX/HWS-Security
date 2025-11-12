"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

interface MenuItem {
  id: string
  label: string
  url: string
  target?: "_blank" | "_self"
  children?: MenuItem[]
}

interface Menu {
  id: string
  name: string
  location: "header" | "footer" | "top"
  items: MenuItem[]
}

export function DynamicMenu({ location }: { location: "header" | "footer" | "top" }) {
  const [menu, setMenu] = useState<Menu | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMenu()
  }, [location])

  const fetchMenu = async () => {
    try {
      setLoading(true)
      const res = await fetch(`/api/menus?location=${location}`)
      const data = await res.json()
      
      if (data.success && data.data) {
        setMenu(data.data)
      }
    } catch (error) {
      console.error("Error fetching menu:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return null
  }

  if (!menu || !menu.items || menu.items.length === 0) {
    return null
  }

  const renderMenuItem = (item: MenuItem) => {
    const isExternal = item.url.startsWith("http") || item.url.startsWith("//")
    const href = item.url.startsWith("/") || isExternal ? item.url : `/${item.url}`
    
    return (
      <Link
        key={item.id}
        href={href}
        target={item.target || "_self"}
        className="px-4 py-2 text-foreground hover:text-accent hover:bg-muted rounded-lg transition-all"
      >
        {item.label}
      </Link>
    )
  }

  if (location === "header") {
    return (
      <>
        {menu.items.map(renderMenuItem)}
      </>
    )
  }

  if (location === "footer") {
    return (
      <div className="flex flex-wrap gap-4">
        {menu.items.map(renderMenuItem)}
      </div>
    )
  }

  if (location === "top") {
    return (
      <div className="flex gap-2 text-sm">
        {menu.items.map(renderMenuItem)}
      </div>
    )
  }

  return null
}

export function DynamicMobileMenu({ location }: { location: "header" | "footer" | "top" }) {
  const [menu, setMenu] = useState<Menu | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMenu()
  }, [location])

  const fetchMenu = async () => {
    try {
      setLoading(true)
      const res = await fetch(`/api/menus?location=${location}`)
      const data = await res.json()
      
      if (data.success && data.data) {
        setMenu(data.data)
      }
    } catch (error) {
      console.error("Error fetching menu:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !menu || !menu.items || menu.items.length === 0) {
    return null
  }

  const renderMenuItem = (item: MenuItem) => {
    const isExternal = item.url.startsWith("http") || item.url.startsWith("//")
    const href = item.url.startsWith("/") || isExternal ? item.url : `/${item.url}`
    
    return (
      <Link
        key={item.id}
        href={href}
        target={item.target || "_self"}
        className="block px-4 py-2 text-foreground hover:text-accent hover:bg-muted rounded-lg transition-all"
      >
        {item.label}
      </Link>
    )
  }

  return <>{menu.items.map(renderMenuItem)}</>
}

