"use client"

import * as React from "react"
import { CopyIcon, CheckIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface CopyButtonProps {
  value: string
  className?: string
  variant?: "default" | "outline" | "ghost" | "secondary"
  size?: "default" | "xs" | "sm" | "icon" | "icon-xs" | "icon-sm"
  label?: string
}

export function CopyButton({
  value,
  className,
  variant = "ghost",
  size = "icon-sm",
  label,
}: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea")
      textarea.value = value
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [value])

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant={variant}
            size={size}
            onClick={handleCopy}
            className={cn(
              "transition-all",
              copied && "text-primary",
              className
            )}
          />
        }
      >
        {copied ? (
          <>
            <CheckIcon weight="bold" className="size-3.5" />
            {label && <span className="text-primary">Copied!</span>}
          </>
        ) : (
          <>
            <CopyIcon className="size-3.5" />
            {label && <span>{label}</span>}
          </>
        )}
      </TooltipTrigger>
      <TooltipContent>{copied ? "Copied!" : "Copy to clipboard"}</TooltipContent>
    </Tooltip>
  )
}
