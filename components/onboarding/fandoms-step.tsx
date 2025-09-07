"use client"

import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockFandoms } from "@/lib/mock-data"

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

interface FandomsStepProps {
  data: OnboardingData
  updateData: (data: Partial<OnboardingData>) => void
}

export function FandomsStep({ data, updateData }: FandomsStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-4">
          Football can be a great conversation starter! Let us know if you support any particular team.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="fandom">Football Team Preference</Label>
        <Select value={data.fandom} onValueChange={(value) => updateData({ fandom: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select your favorite team or preference" />
          </SelectTrigger>
          <SelectContent>
            {mockFandoms.map((fandom) => (
              <SelectItem key={fandom} value={fandom}>
                {fandom}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
