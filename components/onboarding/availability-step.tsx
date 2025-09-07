"use client"

import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { mockTimePreferences } from "@/lib/mock-data"
import { Calendar, Clock } from "lucide-react"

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

interface AvailabilityStepProps {
  data: OnboardingData
  updateData: (data: Partial<OnboardingData>) => void
}

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export function AvailabilityStep({ data, updateData }: AvailabilityStepProps) {
  const toggleDay = (day: string) => {
    const currentDays = data.availability.days
    const isSelected = currentDays.includes(day)

    if (isSelected) {
      updateData({
        availability: {
          ...data.availability,
          days: currentDays.filter((d) => d !== day),
        },
      })
    } else {
      updateData({
        availability: {
          ...data.availability,
          days: [...currentDays, day],
        },
      })
    }
  }

  const setTimePreference = (timePreference: string) => {
    updateData({
      availability: {
        ...data.availability,
        timePreference,
      },
    })
  }

  return (
    <div className="w-full space-y-8">
      <div className="text-center">
        <p className="text-base text-muted-foreground">
          Let us know when you're typically available to meet with your groups.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <Label className="text-lg font-medium">Available Days</Label>
          </div>
          <p className="text-sm text-muted-foreground mb-4">Select all days when you're available</p>
          <div className="space-y-3">
            {DAYS_OF_WEEK.map((day) => {
              const isSelected = data.availability.days.includes(day)
              return (
                <div
                  key={day}
                  className="flex items-center space-x-3 p-3 rounded-lg border border-border/50 bg-background/50 hover:bg-muted/30 transition-colors"
                >
                  <Checkbox
                    id={day}
                    checked={isSelected}
                    onCheckedChange={() => toggleDay(day)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <Label htmlFor={day} className="text-base font-medium cursor-pointer flex-1">
                    {day}
                  </Label>
                </div>
              )
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <Label className="text-lg font-medium">Preferred Time</Label>
          </div>
          <p className="text-sm text-muted-foreground mb-4">When do you prefer to meet?</p>
          <RadioGroup value={data.availability.timePreference} onValueChange={setTimePreference} className="space-y-3">
            {mockTimePreferences.map((time) => (
              <div
                key={time}
                className="flex items-center space-x-3 p-3 rounded-lg border border-border/50 bg-background/50 hover:bg-muted/30 transition-colors"
              >
                <RadioGroupItem
                  value={time}
                  id={time}
                  className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <Label htmlFor={time} className="text-base font-medium cursor-pointer flex-1">
                  {time}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </div>
    </div>
  )
}
