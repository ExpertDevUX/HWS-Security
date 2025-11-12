import { getPageBySlug, getPublishedPages } from "@/lib/db"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { notFound } from "next/navigation"

export async function generateStaticParams() {
  try {
    const pages = await getPublishedPages()
    return pages.map((page: any) => ({
      slug: page.slug,
    }))
  } catch {
    return []
  }
}

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  try {
    const page = await getPageBySlug(slug)

    if (!page || !page.is_published) {
      notFound()
    }

    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Navigation />
        <main className="flex-1 py-8 px-4">
          <div className={`max-w-7xl mx-auto ${page.template === "full-width" ? "max-w-full px-0" : ""}`}>
            <article className="prose prose-lg dark:prose-invert max-w-none">
              <h1 className="text-4xl font-bold text-foreground mb-6">{page.title}</h1>
              <div
                className="text-foreground"
                dangerouslySetInnerHTML={{ __html: page.content }}
              />
            </article>
          </div>
        </main>
        <Footer />
      </div>
    )
  } catch (error) {
    console.error("Error loading page:", error)
    notFound()
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  try {
    const page = await getPageBySlug(slug)

    if (!page || !page.is_published) {
      return {
        title: "Page Not Found",
      }
    }

    return {
      title: page.title,
      description: page.meta_description || page.title,
      keywords: page.meta_keywords,
    }
  } catch {
    return {
      title: "Page Not Found",
    }
  }
}

