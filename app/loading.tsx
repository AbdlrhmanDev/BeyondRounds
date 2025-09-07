import { Heart } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Heart className="h-8 w-8 text-primary mx-auto mb-4 animate-pulse" />
        <p className="text-muted-foreground">Loading BeyondRounds...</p>
      </div>
    </div>
  )
}
