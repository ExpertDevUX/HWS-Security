import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface PostNavProps {
  previousPost?: { id: number; title: string }
  nextPost?: { id: number; title: string }
}

export default function PostNavigation({ previousPost, nextPost }: PostNavProps) {
  return (
    <div className="grid grid-cols-2 gap-4 my-12">
      {previousPost ? (
        <Link href={`/blog/${previousPost.id}`}>
          <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
            <ArrowLeft className="w-4 h-4" />
            <div className="text-left">
              <div className="text-xs text-muted-foreground">Previous Post</div>
              <div className="text-sm font-semibold truncate">{previousPost.title}</div>
            </div>
          </Button>
        </Link>
      ) : (
        <div></div>
      )}

      {nextPost ? (
        <Link href={`/blog/${nextPost.id}`}>
          <Button variant="outline" className="w-full justify-end gap-2 bg-transparent">
            <div className="text-right">
              <div className="text-xs text-muted-foreground">Next Post</div>
              <div className="text-sm font-semibold truncate">{nextPost.title}</div>
            </div>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      ) : (
        <div></div>
      )}
    </div>
  )
}
