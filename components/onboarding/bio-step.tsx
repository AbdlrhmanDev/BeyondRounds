"use client"

import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { User } from "lucide-react"

interface OnboardingData {
  city: string
  specialty: string
  gender: string
  interests: string[]
  availability_slots: string[]
  bio: string
}

interface BioStepProps {
  data: OnboardingData
  updateData: (data: Partial<OnboardingData>) => void
}

export function BioStep({ data, updateData }: BioStepProps) {
  return (
    <div className="w-full space-y-8">
      <div className="space-y-4">
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <User className="h-5 w-5 text-primary" />
          </div>
          <Label htmlFor="bio" className="text-lg font-medium">
            Bio
          </Label>
        </div>
        <Textarea
          id="bio"
          placeholder="Tell us a bit about yourself, your interests, and what you're looking for in a medical community..."
          value={data.bio}
          onChange={(e) => updateData({ bio: e.target.value })}
          className="min-h-[200px] text-base border-border/50 bg-background/50 resize-none"
        />
        <p className="text-sm text-muted-foreground">
          This helps other doctors get to know you better.
        </p>
      </div>
    </div>
  )
}
