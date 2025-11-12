"use client"

import { Clock, User, Calendar } from "lucide-react"
import { Card } from "@/components/ui/card"
import Link from "next/link"

interface BlogPost {
  id: string | number
  title: string
  excerpt: string
  category: string
  date: string
  author: string
  readTime: number
  image: string
  featured?: boolean
  slug?: string
}

export default function BlogCard({ post }: { post: BlogPost }) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  return (
    <Link href={`/blog/${post.slug || post.id}`} className="block group">
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group h-full">
        {/* Image */}
        <div className="overflow-hidden h-48 bg-muted">
          <img
            src={post.image || "/placeholder.svg"}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
              {post.category}
            </span>
          </div>

          <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2 group-hover:text-accent transition-colors">
            {post.title}
          </h3>

          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>

          {/* Metadata */}
          <div className="space-y-2 text-xs text-muted-foreground border-t border-border pt-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(post.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} min read</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
