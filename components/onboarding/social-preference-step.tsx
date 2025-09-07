"use client"

import { Button } from "@/components/ui/button"
import { mockSocialPreferences } from "@/lib/mock-data"
import { Coffee, Utensils, MapPin, Dumbbell, Palette, TreePine } from "lucide-react"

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

interface SocialPreferenceStepProps {
  data: OnboardingData
  updateData: (data: Partial<OnboardingData>) => void
}

export function SocialPreferenceStep({ data, updateData }: SocialPreferenceStepProps) {
  const getIcon = (preference: string) => {
    switch (preference) {
      case "Coffee":
        return Coffee
      case "Dinner":
        return Utensils
      case "Walk":
        return MapPin
      case "Sport":
        return Dumbbell
      case "Cultural Events":
        return Palette
      case "Outdoor Activities":
        return TreePine
      default:
        return Coffee
    }
  }

  const getDescription = (preference: string) => {
    switch (preference) {
      case "Dinner":
        return "Enjoy meals together at restaurants"
      case "Coffee":
        return "Casual coffee meetups and conversations"
      case "Walk":
        return "Walking tours and outdoor strolls"
      case "Sport":
        return "Active sports and fitness activities"
      case "Cultural Events":
        return "Museums, theaters, and cultural venues"
      case "Outdoor Activities":
        return "Hiking, cycling, and nature activities"
      default:
        return ""
    }
  }

  return (
    <div className="w-full space-y-8">
      <div className="text-center">
        <p className="text-base text-muted-foreground">
          What type of social activities do you prefer when meeting new people?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockSocialPreferences.map((preference) => {
          const isSelected = data.socialPreference === preference
          const Icon = getIcon(preference)
          return (
            <Button
              key={preference}
              variant={isSelected ? "default" : "outline"}
              onClick={() => updateData({ socialPreference: preference })}
              className="justify-start h-auto p-6 border-border/50 bg-background/50 hover:bg-muted/50 transition-all"
            >
              <div className="flex items-start space-x-4 text-left w-full">
                <div className={`p-2 rounded-lg ${isSelected ? "bg-primary-foreground/20" : "bg-primary/10"}`}>
                  <Icon className={`h-5 w-5 ${isSelected ? "text-primary-foreground" : "text-primary"}`} />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-base mb-1">{preference}</div>
                  <div className={`text-sm ${isSelected ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                    {getDescription(preference)}
                  </div>
                </div>
              </div>
            </Button>
          )
        })}
      </div>
    </div>
  )
}
