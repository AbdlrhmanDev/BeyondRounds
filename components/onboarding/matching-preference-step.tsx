"use client"

import { Button } from "@/components/ui/button"
import { Users, UserCheck, Shuffle } from "lucide-react"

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

interface MatchingPreferenceStepProps {
  data: OnboardingData
  updateData: (data: Partial<OnboardingData>) => void
}

const MATCHING_OPTIONS = [
  {
    value: "same_specialty",
    label: "Same Specialty",
    description: "Match me with doctors from my specialty",
    icon: UserCheck,
  },
  {
    value: "different_specialty",
    label: "Different Specialties",
    description: "Match me with doctors from other specialties",
    icon: Users,
  },
  {
    value: "no_preference",
    label: "No Preference",
    description: "I'm open to meeting doctors from any specialty",
    icon: Shuffle,
  },
]

export function MatchingPreferenceStep({ data, updateData }: MatchingPreferenceStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-4">
          How would you like to be matched with other doctors? This helps us create more compatible groups.
        </p>
      </div>

      <div className="space-y-3">
        {MATCHING_OPTIONS.map((option) => {
          const isSelected = data.matchingPreference === option.value
          const Icon = option.icon
          return (
            <Button
              key={option.value}
              variant={isSelected ? "default" : "outline"}
              onClick={() => updateData({ matchingPreference: option.value })}
              className="w-full justify-start h-auto p-4"
            >
              <div className="flex items-start space-x-3">
                <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <div className="font-medium">{option.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">{option.description}</div>
                </div>
              </div>
            </Button>
          )
        })}
      </div>
    </div>
  )
}
