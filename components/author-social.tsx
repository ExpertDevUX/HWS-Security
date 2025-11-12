import { Github, Linkedin, Twitter, Mail } from "lucide-react"
import Link from "next/link"

interface AuthorSocialProps {
  authorName: string
  authorBio: string
  socialLinks?: {
    github?: string
    linkedin?: string
    twitter?: string
    email?: string
  }
}

export default function AuthorSocial({ authorName, authorBio, socialLinks }: AuthorSocialProps) {
  const socials = [
    {
      name: "GitHub",
      icon: Github,
      href: socialLinks?.github || "#",
      color: "text-[#333333]",
      hoverColor: "hover:text-[#1a1a1a]",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: socialLinks?.linkedin || "#",
      color: "text-[#0A66C2]",
      hoverColor: "hover:text-[#084BA4]",
    },
    {
      name: "Twitter",
      icon: Twitter,
      href: socialLinks?.twitter || "#",
      color: "text-[#1DA1F2]",
      hoverColor: "hover:text-[#1a8cd8]",
    },
    {
      name: "Email",
      icon: Mail,
      href: socialLinks?.email || "#",
      color: "text-[#EA4335]",
      hoverColor: "hover:text-[#c5221f]",
    },
  ]

  return (
    <div className="flex gap-4 items-start">
      <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
        <span className="text-2xl font-bold text-accent">{authorName.charAt(0)}</span>
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-foreground mb-2">{authorName}</h4>
        <p className="text-sm text-muted-foreground mb-4">{authorBio}</p>
        <div className="flex gap-2">
          {socials.map((social) => {
            const Icon = social.icon
            return (
              <Link
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-lg bg-muted hover:bg-accent/20 transition-colors ${social.color} ${social.hoverColor}`}
                title={social.name}
              >
                <Icon className="w-4 h-4" />
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
