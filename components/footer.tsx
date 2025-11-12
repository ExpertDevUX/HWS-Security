"use client"

import { Shield, Github, Linkedin, Twitter, Mail, Rss, MapPin, Phone } from "lucide-react"
import Link from "next/link"
import { DynamicMenu } from "@/components/dynamic-menu"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      href: "#",
      bgColor: "bg-[#333333]",
      borderColor: "border-[#333333]",
      hoverColor: "hover:bg-[#1a1a1a]",
      label: "GitHub",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "#",
      bgColor: "bg-[#0A66C2]",
      borderColor: "border-[#0A66C2]",
      hoverColor: "hover:bg-[#084BA4]",
      label: "LinkedIn",
    },
    {
      name: "Twitter",
      icon: Twitter,
      href: "#",
      bgColor: "bg-[#1DA1F2]",
      borderColor: "border-[#1DA1F2]",
      hoverColor: "hover:bg-[#1a8cd8]",
      label: "Twitter",
    },
    {
      name: "Email",
      icon: Mail,
      href: "#",
      bgColor: "bg-[#EA4335]",
      borderColor: "border-[#EA4335]",
      hoverColor: "hover:bg-[#c5221f]",
      label: "Email",
    },
  ]

  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Features", href: "#" },
        { name: "Pricing", href: "#" },
        { name: "Security", href: "#" },
        { name: "Roadmap", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Blog", href: "/" },
        { name: "Guides", href: "#" },
        { name: "Tutorials", href: "#" },
        { name: "Webinars", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Contact", href: "#" },
        { name: "Partners", href: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Service", href: "#" },
        { name: "Cookie Policy", href: "#" },
        { name: "GDPR", href: "#" },
      ],
    },
  ]

  return (
    <footer className="bg-card border-t border-border mt-20">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-accent" />
              <span className="text-xl font-bold text-foreground">SecureVault</span>
            </div>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Your trusted source for security insights, best practices, and expert guidance.
            </p>
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-1 text-accent" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 flex-shrink-0 mt-1 text-accent" />
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </div>

          {/* Footer Links Grid - Dynamic Menu */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <DynamicMenu location="footer" />
          </div>
          
          {/* Fallback Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-foreground mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8"></div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Copyright */}
          <div className="text-sm text-muted-foreground">
            <p>&copy; {currentYear} SecureVault. All rights reserved.</p>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.name}
                  href={social.href}
                  className={`p-3 rounded-full border-2 ${social.borderColor} ${social.bgColor} text-white transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                  aria-label={social.label}
                  title={social.label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              )
            })}
          </div>

          {/* Additional Links - Top Menu */}
          <div className="flex justify-end gap-6 text-sm">
            <DynamicMenu location="top" />
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
              Sitemap
            </a>
            <a href="#" className="flex items-center gap-1 text-muted-foreground hover:text-accent transition-colors">
              <Rss className="w-4 h-4" />
              RSS
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
