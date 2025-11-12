import type React from "react"
import { Analytics } from "@vercel/analytics/next"
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Inter, Roboto, Open_Sans, Lato, Montserrat, Poppins, Raleway, Playfair_Display, Merriweather, Source_Sans_3, Ubuntu, Dosis, Quicksand, Work_Sans, Nunito, Fira_Sans, Barlow, Rubik, Cabin, Oxygen, Archivo, Manrope, Lexend, Sora, Space_Grotesk, Inter_Tight, Plus_Jakarta_Sans, Onest, Figtree } from "next/font/google"
import { AuthProvider } from "@/lib/auth-context"
import { Toaster } from "sonner"
import { SessionProvider } from "next-auth/react"
import "./globals.css"



// Comprehensive Google Fonts collection
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const roboto = Roboto({ weight: ["300", "400", "500", "700"], subsets: ["latin"], variable: "--font-roboto" })
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans" })
const lato = Lato({ weight: ["300", "400", "700"], subsets: ["latin"], variable: "--font-lato" })
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" })
const poppins = Poppins({ weight: ["300", "400", "500", "600", "700"], subsets: ["latin"], variable: "--font-poppins" })
const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })
const merriweather = Merriweather({ weight: ["300", "400", "700"], subsets: ["latin"], variable: "--font-merriweather" })
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans" })
const ubuntu = Ubuntu({ weight: ["300", "400", "500", "700"], subsets: ["latin"], variable: "--font-ubuntu" })
const dosis = Dosis({ subsets: ["latin"], variable: "--font-dosis" })
const quicksand = Quicksand({ subsets: ["latin"], variable: "--font-quicksand" })
const workSans = Work_Sans({ subsets: ["latin"], variable: "--font-work-sans" })
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" })
const firaSans = Fira_Sans({ weight: ["300", "400", "500", "600", "700"], subsets: ["latin"], variable: "--font-fira-sans" })
const barlow = Barlow({ weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"], subsets: ["latin"], variable: "--font-barlow" })
const rubik = Rubik({ subsets: ["latin"], variable: "--font-rubik" })
const cabin = Cabin({ subsets: ["latin"], variable: "--font-cabin" })
const oxygen = Oxygen({ weight: ["300", "400", "700"], subsets: ["latin"], variable: "--font-oxygen" })
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" })
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" })
const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend" })
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" })
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight" })
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta" })
const onest = Onest({ subsets: ["latin"], variable: "--font-onest" })
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" })

export const metadata: Metadata = {
  title: "SecureVault - Security Blog & Insights",
  description: "Stay ahead of cyber threats with in-depth security analysis and expert insights.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased ${inter.variable} ${roboto.variable} ${openSans.variable} ${lato.variable} ${montserrat.variable} ${poppins.variable} ${raleway.variable} ${playfair.variable} ${merriweather.variable} ${sourceSans.variable} ${ubuntu.variable} ${dosis.variable} ${quicksand.variable} ${workSans.variable} ${nunito.variable} ${firaSans.variable} ${barlow.variable} ${rubik.variable} ${cabin.variable} ${oxygen.variable} ${archivo.variable} ${manrope.variable} ${lexend.variable} ${sora.variable} ${spaceGrotesk.variable} ${interTight.variable} ${plusJakartaSans.variable} ${onest.variable} ${figtree.variable}`}>
        <AuthProvider>
          {children}
          <Analytics />
          <Toaster position="top-right" richColors />
        </AuthProvider>
      </body>
    </html>
  )
}
