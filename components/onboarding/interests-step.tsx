"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { mockInterests } from "@/lib/mock-data"
import { X, Plus, Heart } from "lucide-react"

interface OnboardingData {
  city: string
  specialty: string
  interests: string[]
  fandom: string
  socialPreference: string
  availability: {
    days: string[]
    timePreference: string
  }
  matchingPreference: string
}

interface InterestsStepProps {
  data: OnboardingData
  updateData: (data: Partial<OnboardingData>) => void
}

export function InterestsStep({ data, updateData }: InterestsStepProps) {
  const toggleInterest = (interest: string) => {
    const currentInterests = data.interests
    const isSelected = currentInterests.includes(interest)

    if (isSelected) {
      updateData({
        interests: currentInterests.filter((i) => i !== interest),
      })
    } else {
      updateData({
        interests: [...currentInterests, interest],
      })
    }
  }

  const removeInterest = (interest: string) => {
    updateData({
      interests: data.interests.filter((i) => i !== interest),
    })
  }

  return (
    <div className="w-full space-y-8">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <Heart className="h-6 w-6 text-primary" />
          </div>
        </div>
        <p className="text-base text-muted-foreground">
          Select the activities and topics that interest you. This helps us match you with like-minded doctors.
        </p>
      </div>

      {data.interests.length > 0 && (
        <div className="p-6 rounded-xl bg-muted/30 border border-border/50">
          <p className="text-sm font-medium mb-4 flex items-center">
            <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
            Selected interests ({data.interests.length})
          </p>
          <div className="flex flex-wrap gap-3">
            {data.interests.map((interest) => (
              <Badge key={interest} variant="secondary" className="flex items-center gap-2 px-3 py-2 text-sm">
                {interest}
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 hover:bg-transparent text-muted-foreground hover:text-destructive"
                  onClick={() => removeInterest(interest)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="text-sm font-medium mb-4 text-muted-foreground">Available interests:</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {mockInterests.map((interest) => {
            const isSelected = data.interests.includes(interest)
            return (
              <Button
                key={interest}
                variant={isSelected ? "default" : "outline"}
                size="lg"
                onClick={() => toggleInterest(interest)}
                className="justify-start h-12 text-base font-medium border-border/50 bg-background/50 hover:bg-muted/50 transition-all"
              >
                {isSelected ? (
                  <span className="w-2 h-2 bg-primary-foreground rounded-full mr-3"></span>
                ) : (
                  <Plus className="w-4 h-4 mr-3" />
                )}
                {interest}
              </Button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
