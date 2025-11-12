import { getPublishedBlogPosts } from "@/lib/db"
import BlogLayout from "@/components/blog-layout"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import BackToTopButton from "@/components/back-to-top-button"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog - SecureVault",
  description: "Stay ahead of cyber threats with in-depth security analysis and expert insights.",
}

export default async function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <main className="flex-1">
        <BlogLayout />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}