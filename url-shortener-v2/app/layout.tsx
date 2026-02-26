import type { Metadata } from "next"
import { JetBrains_Mono, Space_Mono } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "sonner"
import { Header } from "@/components/header"
import "./globals.css"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
})

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "700"],
})

export const metadata: Metadata = {
  title: "snip. — URL Shortener",
  description:
    "A brutalist URL shortener. Shorten, track, and manage your links.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased noise-overlay bg-grid-dots min-h-screen dark">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <footer className="border-t py-4">
                <div className="mx-auto max-w-5xl px-6">
                  <p className="text-muted-foreground text-[10px] uppercase tracking-[0.2em]">
                    snip. &mdash; {new Date().getFullYear()} &mdash; built with
                    precision
                  </p>
                </div>
              </footer>
            </div>
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  borderRadius: 0,
                  fontFamily: "var(--font-sans)",
                  fontSize: "12px",
                },
              }}
            />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
