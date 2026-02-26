export interface ShortenedUrl {
  id: string
  originalUrl: string
  shortCode: string
  shortUrl: string
  clicks: number
  createdAt: Date
}

// Generate a random short code
function generateShortCode(): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789"
  let code = ""
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)]
  }
  return code
}

// Simulated URL store (client-side only)
const STORAGE_KEY = "url-shortener-data"

export function getStoredUrls(): ShortenedUrl[] {
  if (typeof window === "undefined") return []
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return []
    return JSON.parse(data).map((item: ShortenedUrl) => ({
      ...item,
      createdAt: new Date(item.createdAt),
    }))
  } catch {
    return []
  }
}

export function storeUrl(url: ShortenedUrl): void {
  const urls = getStoredUrls()
  urls.unshift(url)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(urls))
}

export function deleteStoredUrl(id: string): void {
  const urls = getStoredUrls().filter((u) => u.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(urls))
}

export function createShortenedUrl(originalUrl: string): ShortenedUrl {
  const shortCode = generateShortCode()
  const baseUrl =
    typeof window !== "undefined" ? window.location.origin : "https://short.url"
  return {
    id: crypto.randomUUID(),
    originalUrl,
    shortCode,
    shortUrl: `${baseUrl}/${shortCode}`,
    clicks: Math.floor(Math.random() * 150),
    createdAt: new Date(),
  }
}

export function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    return parsed.protocol === "http:" || parsed.protocol === "https:"
  } catch {
    return false
  }
}
