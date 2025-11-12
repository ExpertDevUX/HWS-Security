"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AdminSidebar from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Github, Mail, Lock } from "lucide-react"

export default function AdminSettings() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("oauth")
  const [oauthSettings, setOauthSettings] = useState({
    googleClientId: "",
    googleClientSecret: "",
    githubClientId: "",
    githubClientSecret: "",
  })
  const [connected, setConnected] = useState({
    google: false,
    github: false,
  })

  const handleGoogleConnect = () => {
    if (oauthSettings.googleClientId && oauthSettings.googleClientSecret) {
      setConnected({ ...connected, google: true })
      console.log("[v0] Google OAuth connected")
    } else {
      alert("Please fill in Google Client ID and Secret")
    }
  }

  const handleGithubConnect = () => {
    if (oauthSettings.githubClientId && oauthSettings.githubClientSecret) {
      setConnected({ ...connected, github: true })
      console.log("[v0] GitHub OAuth connected")
    } else {
      alert("Please fill in GitHub Client ID and Secret")
    }
  }

  const handleGoogleDisconnect = () => {
    setConnected({ ...connected, google: false })
    setOauthSettings({ ...oauthSettings, googleClientId: "", googleClientSecret: "" })
  }

  const handleGithubDisconnect = () => {
    setConnected({ ...connected, github: false })
    setOauthSettings({ ...oauthSettings, githubClientId: "", githubClientSecret: "" })
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />

      <main className="flex-1 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex items-center gap-4">
            <button onClick={() => router.back()} className="p-2 hover:bg-muted rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Admin Settings</h1>
              <p className="text-muted-foreground">Configure OAuth providers and security settings</p>
            </div>
          </div>

          <div className="flex gap-6">
            {/* Sidebar */}
            <AdminSidebar activeTab="settings" setActiveTab={setActiveTab} />

            {/* Main Content */}
            <div className="flex-1 space-y-6">
              {activeTab === "oauth" && (
                <>
                  {/* Google OAuth */}
                  <Card className="p-8 bg-card border-border">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <Mail className="w-6 h-6 text-red-600" />
                        <h2 className="text-2xl font-bold text-foreground">Google OAuth</h2>
                      </div>
                      {connected.google && (
                        <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                          Connected
                        </span>
                      )}
                    </div>

                    {connected.google ? (
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <p className="text-sm text-green-800">
                            Google OAuth is connected and active. Users can sign in with their Google account.
                          </p>
                        </div>
                        <Button onClick={handleGoogleDisconnect} className="bg-red-600 text-white hover:bg-red-700">
                          Disconnect Google
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                          Set up Google OAuth to allow users to sign in with their Google account.
                        </p>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">Google Client ID</label>
                          <input
                            type="text"
                            placeholder="your-client-id.apps.googleusercontent.com"
                            value={oauthSettings.googleClientId}
                            onChange={(e) => setOauthSettings({ ...oauthSettings, googleClientId: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            Google Client Secret
                          </label>
                          <input
                            type="password"
                            placeholder="••••••••••••••••"
                            value={oauthSettings.googleClientSecret}
                            onChange={(e) => setOauthSettings({ ...oauthSettings, googleClientSecret: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                          />
                        </div>
                        <Button
                          onClick={handleGoogleConnect}
                          className="bg-accent text-accent-foreground hover:bg-accent/90"
                        >
                          Connect Google OAuth
                        </Button>
                      </div>
                    )}
                  </Card>

                  {/* GitHub OAuth */}
                  <Card className="p-8 bg-card border-border">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <Github className="w-6 h-6 text-gray-900" />
                        <h2 className="text-2xl font-bold text-foreground">GitHub OAuth</h2>
                      </div>
                      {connected.github && (
                        <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                          Connected
                        </span>
                      )}
                    </div>

                    {connected.github ? (
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <p className="text-sm text-green-800">
                            GitHub OAuth is connected and active. Users can sign in with their GitHub account.
                          </p>
                        </div>
                        <Button onClick={handleGithubDisconnect} className="bg-red-600 text-white hover:bg-red-700">
                          Disconnect GitHub
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                          Set up GitHub OAuth to allow users to sign in with their GitHub account.
                        </p>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">GitHub Client ID</label>
                          <input
                            type="text"
                            placeholder="your-github-client-id"
                            value={oauthSettings.githubClientId}
                            onChange={(e) => setOauthSettings({ ...oauthSettings, githubClientId: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            GitHub Client Secret
                          </label>
                          <input
                            type="password"
                            placeholder="••••••••••••••••"
                            value={oauthSettings.githubClientSecret}
                            onChange={(e) => setOauthSettings({ ...oauthSettings, githubClientSecret: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                          />
                        </div>
                        <Button
                          onClick={handleGithubConnect}
                          className="bg-accent text-accent-foreground hover:bg-accent/90"
                        >
                          Connect GitHub OAuth
                        </Button>
                      </div>
                    )}
                  </Card>

                  {/* Security Notes */}
                  <Card className="p-6 bg-blue-50 border border-blue-200">
                    <div className="flex gap-3">
                      <Lock className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold text-blue-900 mb-2">How to get OAuth Credentials</h3>
                        <ul className="text-sm text-blue-800 space-y-2">
                          <li>
                            <strong>Google:</strong> Visit{" "}
                            <a
                              href="https://console.cloud.google.com"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline"
                            >
                              Google Cloud Console
                            </a>{" "}
                            to create OAuth 2.0 credentials
                          </li>
                          <li>
                            <strong>GitHub:</strong> Go to Settings &gt; Developer settings &gt; OAuth Apps to create
                            your application
                          </li>
                        </ul>
                      </div>
                    </div>
                  </Card>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
