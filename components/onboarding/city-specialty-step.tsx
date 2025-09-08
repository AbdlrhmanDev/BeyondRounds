"use client"

import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockCities, mockSpecialties } from "@/lib/mock-data"
import { MapPin, Stethoscope, User } from "lucide-react"

interface OnboardingData {
  city: string
  specialty: string
  gender: string
  interests: string[]
  availability_slots: string[]
  bio: string
}

interface CitySpecialtyStepProps {
  data: OnboardingData
  updateData: (data: Partial<OnboardingData>) => void
}

export function CitySpecialtyStep({ data, updateData }: CitySpecialtyStepProps) {
  const genderOptions = ["Male", "Female", "Other", "Prefer not to say"]

  return (
    <div className="w-full space-y-8">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="space-y-4">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <Label htmlFor="city" className="text-lg font-medium">
              City
            </Label>
          </div>
          <Select value={data.city} onValueChange={(value) => updateData({ city: value })}>
            <SelectTrigger className="h-12 text-base border-border/50 bg-background/50">
              <SelectValue placeholder="Select your city" />
            </SelectTrigger>
            <SelectContent>
              {mockCities.map((city) => (
                <SelectItem key={city} value={city} className="text-base">
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground">This helps us connect you with doctors in your area.</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Stethoscope className="h-5 w-5 text-primary" />
            </div>
            <Label htmlFor="specialty" className="text-lg font-medium">
              Medical Specialty
            </Label>
          </div>
          <Select value={data.specialty} onValueChange={(value) => updateData({ specialty: value })}>
            <SelectTrigger className="h-12 text-base border-border/50 bg-background/50">
              <SelectValue placeholder="Select your specialty" />
            </SelectTrigger>
            <SelectContent>
              {mockSpecialties.map((specialty) => (
                <SelectItem key={specialty} value={specialty} className="text-base">
                  {specialty}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground">Your medical specialty helps with relevant matching.</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <User className="h-5 w-5 text-primary" />
            </div>
            <Label htmlFor="gender" className="text-lg font-medium">
              Gender
            </Label>
          </div>
          <Select value={data.gender} onValueChange={(value) => updateData({ gender: value })}>
            <SelectTrigger className="h-12 text-base border-border/50 bg-background/50">
              <SelectValue placeholder="Select your gender" />
            </SelectTrigger>
            <SelectContent>
              {genderOptions.map((gender) => (
                <SelectItem key={gender} value={gender} className="text-base">
                  {gender}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground">This helps us create better matches for you.</p>
        </div>
      </div>
    </div>
  )
}
