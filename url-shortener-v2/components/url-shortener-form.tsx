"use client"

import * as React from "react"
import { ArrowRightIcon, LinkIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import { isValidUrl } from "@/lib/url-store"

interface UrlShortenerFormProps {
  onSubmit: (url: string) => Promise<void>
  isLoading: boolean
}

export function UrlShortenerForm({ onSubmit, isLoading }: UrlShortenerFormProps) {
  const [url, setUrl] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)
  const [isFocused, setIsFocused] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const trimmed = url.trim()

    if (!trimmed) {
      setError("Please enter a URL")
      inputRef.current?.focus()
      return
    }

    // Auto-prepend https:// if no protocol
    const urlToValidate = trimmed.match(/^https?:\/\//)
      ? trimmed
      : `https://${trimmed}`

    if (!isValidUrl(urlToValidate)) {
      setError("Please enter a valid URL (e.g., https://example.com)")
      inputRef.current?.focus()
      return
    }

    await onSubmit(urlToValidate)
    setUrl("")
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={cn(
          "ring-foreground/10 flex items-stretch ring-1 transition-all",
          isFocused && "ring-primary/50 glow-border",
          error && "ring-destructive/50"
        )}
      >
        {/* Terminal prompt prefix */}
        <div className="bg-muted/50 border-r flex items-center px-3">
          <LinkIcon weight="bold" className="text-primary size-4" />
        </div>

        {/* URL Input */}
        <Input
          ref={inputRef}
          type="text"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value)
            if (error) setError(null)
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Paste your long URL here..."
          className="h-11 flex-1 border-none text-sm shadow-none ring-0 focus-visible:ring-0 focus-visible:border-transparent"
          disabled={isLoading}
          aria-label="URL to shorten"
          aria-invalid={!!error}
          autoComplete="url"
        />

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          size="lg"
          className="h-11 gap-2 border-l px-5 font-semibold"
        >
          {isLoading ? (
            <>
              <Spinner className="size-3.5" />
              <span className="hidden sm:inline">Processing</span>
            </>
          ) : (
            <>
              <span className="hidden sm:inline">Shorten</span>
              <ArrowRightIcon weight="bold" className="size-3.5" />
            </>
          )}
        </Button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="animate-fade-up mt-2 flex items-center gap-1.5">
          <div className="bg-destructive size-1" />
          <p className="text-destructive text-xs">{error}</p>
        </div>
      )}
    </form>
  )
}
