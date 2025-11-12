import { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import GitHubProvider from "next-auth/providers/github"
import NeonAdapter from "@auth/neon-adapter"
import { getNeonConnection } from "./db"

export const authOptions: NextAuthOptions = {
  // adapter: NeonAdapter(getNeonConnection()!), // Temporarily disabled to test
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID || "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      return session
    },
    async jwt({ token, account }) {
      return token
    },
  },
  pages: {
    signIn: "/sign-in",
    error: "/sign-in",
  },
}