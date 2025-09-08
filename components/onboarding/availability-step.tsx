"use client"

import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { mockTimePreferences } from "@/lib/mock-data"
import { Calendar, Clock } from "lucide-react"

interface OnboardingData {
  city: string
  specialty: string
  gender: string
  interests: string[]
  availability_slots: string[]
  bio: string
}

interface AvailabilityStepProps {
  data: OnboardingData
  updateData: (data: Partial<OnboardingData>) => void
}

const AVAILABILITY_SLOTS = [
  "Monday Morning",
  "Monday Afternoon", 
  "Monday Evening",
  "Tuesday Morning",
  "Tuesday Afternoon",
  "Tuesday Evening",
  "Wednesday Morning",
  "Wednesday Afternoon",
  "Wednesday Evening",
  "Thursday Morning",
  "Thursday Afternoon",
  "Thursday Evening",
  "Friday Morning",
  "Friday Afternoon",
  "Friday Evening",
  "Saturday Morning",
  "Saturday Afternoon",
  "Saturday Evening",
  "Sunday Morning",
  "Sunday Afternoon",
  "Sunday Evening"
]

export function AvailabilityStep({ data, updateData }: AvailabilityStepProps) {
  const toggleSlot = (slot: string) => {
    const currentSlots = data.availability_slots
    const isSelected = currentSlots.includes(slot)

    if (isSelected) {
      updateData({
        availability_slots: currentSlots.filter((s) => s !== slot),
      })
    } else {
      updateData({
        availability_slots: [...currentSlots, slot],
      })
    }
  }

  return (
    <div className="w-full space-y-8">
      <div className="text-center">
        <p className="text-base text-muted-foreground">
          Let us know when you're typically available to meet with your groups.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <Calendar className="h-5 w-5 text-primary" />
          </div>
          <Label className="text-lg font-medium">Available Time Slots</Label>
        </div>
        <p className="text-sm text-muted-foreground mb-4">Select all time slots when you're available</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {AVAILABILITY_SLOTS.map((slot) => {
            const isSelected = data.availability_slots.includes(slot)
            return (
              <div
                key={slot}
                className="flex items-center space-x-3 p-3 rounded-lg border border-border/50 bg-background/50 hover:bg-muted/30 transition-colors"
              >
                <Checkbox
                  id={slot}
                  checked={isSelected}
                  onCheckedChange={() => toggleSlot(slot)}
                  className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <Label htmlFor={slot} className="text-sm font-medium cursor-pointer flex-1">
                  {slot}
                </Label>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
