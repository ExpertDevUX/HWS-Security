"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface BlogPost {
  id: string
  title: string
  content: string
  category: string
  date: string
  views: number
  status: "Published" | "Draft"
  image: string
  author: string
}

interface BlogStore {
  posts: BlogPost[]
  addPost: (post: BlogPost) => void
  updatePost: (id: string, post: Partial<BlogPost>) => void
  deletePost: (id: string) => void
  getPost: (id: string) => BlogPost | undefined
}

export const useBlogStore = create<BlogStore>()(
  persist(
    (set, get) => ({
      posts: [
        {
          id: "1",
          title: "Zero Trust Security",
          content: "<h2>Introduction</h2><p>Zero Trust is a security model based on strict access controls.</p>",
          category: "Security",
          date: "Mar 15, 2024",
          views: 1240,
          status: "Published",
          image: "/digital-security-abstract.png",
          author: "Admin User",
        },
        {
          id: "2",
          title: "API Security Best Practices",
          content: "<h2>Best Practices</h2><p>Securing your APIs is critical for data protection.</p>",
          category: "Best Practices",
          date: "Mar 14, 2024",
          views: 890,
          status: "Published",
          image: "/api-concept.png",
          author: "Admin User",
        },
      ],
      addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
      updatePost: (id, updates) =>
        set((state) => ({
          posts: state.posts.map((post) => (post.id === id ? { ...post, ...updates } : post)),
        })),
      deletePost: (id) =>
        set((state) => ({
          posts: state.posts.filter((post) => post.id !== id),
        })),
      getPost: (id) => get().posts.find((post) => post.id === id),
    }),
    {
      name: "blog-store",
    },
  ),
)
