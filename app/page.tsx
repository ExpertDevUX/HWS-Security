import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import LatestBlogs from "@/components/latest-blogs"
import Footer from "@/components/footer"
import BackToTopButton from "@/components/back-to-top-button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <main className="flex-1">
        <LatestBlogs />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
