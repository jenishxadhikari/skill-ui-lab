"use client"

import * as React from "react"
import { toast } from "sonner"
import { UrlShortenerForm } from "@/components/url-shortener-form"
import { ShortenedUrlResult } from "@/components/shortened-url-result"
import {
  createShortenedUrl,
  storeUrl,
  type ShortenedUrl,
} from "@/lib/url-store"

export default function Page() {
  const [isLoading, setIsLoading] = React.useState(false)
  const [result, setResult] = React.useState<ShortenedUrl | null>(null)

  const handleShorten = async (url: string) => {
    setIsLoading(true)
    setResult(null)

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800))
      const shortened = createShortenedUrl(url)
      storeUrl(shortened)
      setResult(shortened)
      toast.success("URL shortened successfully")
    } catch {
      toast.error("Failed to shorten URL. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col px-6 py-16 md:py-24">
      {/* Hero Section */}
      <div className="animate-fade-up mb-12 max-w-xl">
        <div className="text-primary mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em]">
          <div className="bg-primary h-px w-8" />
          URL Shortener
        </div>
        <h1
          className="mb-3 text-3xl font-bold tracking-tight md:text-4xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Shorten.
          <br />
          <span className="text-primary">Track.</span> Share.
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Transform unwieldy URLs into clean, trackable short links. Paste your
          URL below and get a shortened version instantly.
        </p>
      </div>

      {/* URL Input Section */}
      <div
        className="animate-fade-up delay-200 mb-8 w-full max-w-2xl"
        style={{ opacity: 0 }}
      >
        <UrlShortenerForm onSubmit={handleShorten} isLoading={isLoading} />
      </div>

      {/* Result Section */}
      {result && (
        <div className="w-full max-w-2xl">
          <ShortenedUrlResult result={result} />
        </div>
      )}

      {/* Decorative grid lines */}
      <div className="pointer-events-none mt-20 select-none opacity-30">
        <div className="flex gap-2 text-[10px] tabular-nums">
          <span className="text-muted-foreground">001</span>
          <div className="bg-border h-px flex-1 self-center" />
          <span className="text-muted-foreground">snip.sh</span>
          <div className="bg-border h-px flex-1 self-center" />
          <span className="text-muted-foreground">v2.0</span>
        </div>
      </div>
    </div>
  )
}