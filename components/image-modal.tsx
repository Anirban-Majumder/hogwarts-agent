"use client"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { X, Download } from "lucide-react"

interface ImageModalProps {
  imageUrl: string | null
  onClose: () => void
}

export function ImageModal({ imageUrl, onClose }: ImageModalProps) {
  if (!imageUrl) return null

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = imageUrl
    link.download = "hogwarts-ai-image.png"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <Dialog open={!!imageUrl} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <div className="relative">
          <img src={imageUrl || "/placeholder.svg"} alt="Generated image" className="w-full h-auto rounded-lg" />

          {/* Controls */}
          <div className="absolute top-4 right-4 flex gap-2">
            <Button size="sm" variant="secondary" onClick={handleDownload} className="backdrop-blur-sm">
              <Download className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="secondary" onClick={onClose} className="backdrop-blur-sm">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
