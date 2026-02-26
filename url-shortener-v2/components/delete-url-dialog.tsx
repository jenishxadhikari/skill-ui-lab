"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { WarningIcon } from "@phosphor-icons/react"
import type { ShortenedUrl } from "@/lib/url-store"

interface DeleteUrlDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  url: ShortenedUrl | null
  onConfirm: () => void
}

export function DeleteUrlDialog({
  open,
  onOpenChange,
  url,
  onConfirm,
}: DeleteUrlDialogProps) {
  if (!url) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="bg-destructive/10 mb-2 flex size-10 items-center justify-center">
            <WarningIcon weight="fill" className="text-destructive size-5" />
          </div>
          <DialogTitle>Delete shortened URL</DialogTitle>
          <DialogDescription>
            This will permanently delete the short link{" "}
            <span className="text-foreground font-medium">
              /{url.shortCode}
            </span>
            . This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={onConfirm}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
