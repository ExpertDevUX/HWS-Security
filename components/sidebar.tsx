"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, BookOpen, Shield, Zap } from "lucide-react"

export default function Sidebar() {
  return (
    <div className="space-y-6 sticky top-24">
      {/* Newsletter Signup */}
      <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-bold text-foreground">Subscribe</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Get the latest security insights delivered to your inbox weekly.
        </p>
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground placeholder-muted-foreground text-sm mb-3"
        />
        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Subscribe</Button>
      </Card>

      {/* Featured Resources */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-bold text-foreground">Resources</h3>
        </div>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors cursor-pointer">
            <p className="text-sm font-semibold text-foreground">Security Checklist</p>
            <p className="text-xs text-muted-foreground mt-1">10 essential steps</p>
          </div>
          <div className="p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors cursor-pointer">
            <p className="text-sm font-semibold text-foreground">CVSS Calculator</p>
            <p className="text-xs text-muted-foreground mt-1">Calculate vulnerabilities</p>
          </div>
          <div className="p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors cursor-pointer">
            <p className="text-sm font-semibold text-foreground">Threat Reports</p>
            <p className="text-xs text-muted-foreground mt-1">Latest analysis</p>
          </div>
        </div>
      </Card>

      {/* Quick Tips */}
      <Card className="p-6 bg-primary/5 border-primary/20">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-bold text-foreground">Quick Tip</h3>
        </div>
        <p className="text-sm text-foreground leading-relaxed">
          Always enable two-factor authentication on critical accounts to add an extra layer of security.
        </p>
      </Card>

      {/* About Section */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-bold text-foreground">About This Blog</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          SecureVault is dedicated to providing security professionals and enthusiasts with cutting-edge insights and
          practical security guidance.
        </p>
      </Card>
    </div>
  )
}
