"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AuthGuard } from "@/components/auth-guard"
import { useProfile } from "@/hooks/use-profile"
import { useToast } from "@/hooks/use-toast"
import { ChevronLeft, ChevronRight, Loader2, Heart, Sparkles } from "lucide-react"
import { CitySpecialtyStep } from "@/components/onboarding/city-specialty-step"
import { InterestsStep } from "@/components/onboarding/interests-step"
import { FandomsStep } from "@/components/onboarding/fandoms-step"
import { SocialPreferenceStep } from "@/components/onboarding/social-preference-step"
import { AvailabilityStep } from "@/components/onboarding/availability-step"
import { MatchingPreferenceStep } from "@/components/onboarding/matching-preference-step"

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

const TOTAL_STEPS = 6

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [data, setData] = useState<OnboardingData>({
    city: "",
    specialty: "",
    interests: [],
    fandom: "",
    socialPreference: "",
    availability: {
      days: [],
      timePreference: "",
    },
    matchingPreference: "",
  })

  const { updateProfile } = useProfile()
  const { toast } = useToast()
  const router = useRouter()

  const updateData = (stepData: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...stepData }))
  }

  const nextStep = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return data.city && data.specialty
      case 2:
        return data.interests.length > 0
      case 3:
        return data.fandom
      case 4:
        return data.socialPreference
      case 5:
        return data.availability.days.length > 0 && data.availability.timePreference
      case 6:
        return data.matchingPreference
      default:
        return false
    }
  }

  const handleFinish = async () => {
    setIsSubmitting(true)

    try {
      const { error } = await updateProfile({
        city: data.city,
        specialty: data.specialty,
        interests: data.interests,
        fandom: data.fandom,
        social_preference: data.socialPreference,
        availability_days: data.availability.days,
        availability_time: data.availability.timePreference,
        matching_preference: data.matchingPreference,
        onboarding_completed: true,
      })

      if (error) {
        toast({
          title: "Error",
          description: "Failed to save your profile. Please try again.",
          variant: "destructive",
        })
        return
      }

      toast({
        title: "Profile completed!",
        description: "Welcome to BeyondRounds! Let's find your first group.",
      })

      router.push("/dashboard")
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <CitySpecialtyStep data={data} updateData={updateData} />
      case 2:
        return <InterestsStep data={data} updateData={updateData} />
      case 3:
        return <FandomsStep data={data} updateData={updateData} />
      case 4:
        return <SocialPreferenceStep data={data} updateData={updateData} />
      case 5:
        return <AvailabilityStep data={data} updateData={updateData} />
      case 6:
        return <MatchingPreferenceStep data={data} updateData={updateData} />
      default:
        return null
    }
  }

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return "Location & Specialty"
      case 2:
        return "Your Interests"
      case 3:
        return "Sports Preferences"
      case 4:
        return "Social Activities"
      case 5:
        return "Availability"
      case 6:
        return "Matching Preferences"
      default:
        return ""
    }
  }

  const getStepDescription = () => {
    switch (currentStep) {
      case 1:
        return "Tell us where you're located and your medical specialty"
      case 2:
        return "Select the activities and topics that interest you most"
      case 3:
        return "Any favorite football teams or sports preferences?"
      case 4:
        return "What kind of social activities do you enjoy?"
      case 5:
        return "When are you typically available to meet?"
      case 6:
        return "How would you like to be matched with other doctors?"
      default:
        return ""
    }
  }

  return (
    <AuthGuard requireVerification={true}>
      <div className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-primary/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(139,92,246,0.05),transparent_50%)]"></div>

        <div className="relative z-10 container max-w-4xl mx-auto py-12 px-6">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-2xl bg-primary/10 shadow-elegant">
                <Heart className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-balance">Complete Your Profile</h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Help us create the perfect matches by sharing a bit about yourself and your preferences.
            </p>

            <div className="max-w-md mx-auto">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">Progress</span>
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">
                    Step {currentStep} of {TOTAL_STEPS}
                  </span>
                </div>
              </div>
              <Progress value={(currentStep / TOTAL_STEPS) * 100} className="h-3 shadow-elegant" />
            </div>
          </div>

          <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm max-w-3xl mx-auto">
            <CardHeader className="pb-8">
              <CardTitle className="text-2xl font-heading font-bold text-center">{getStepTitle()}</CardTitle>
              <CardDescription className="text-lg text-center text-muted-foreground">
                {getStepDescription()}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="min-h-[400px] flex items-start">{renderStep()}</div>

              <div className="flex justify-between items-center pt-8 border-t border-border/50">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="h-12 px-6 text-base font-medium bg-background/50 border-border/50"
                >
                  <ChevronLeft className="mr-2 h-5 w-5" />
                  Back
                </Button>

                {currentStep === TOTAL_STEPS ? (
                  <Button
                    onClick={handleFinish}
                    disabled={!canProceed() || isSubmitting}
                    className="h-12 px-8 text-base font-medium shadow-elegant hover:shadow-elegant-lg transition-all"
                  >
                    {isSubmitting && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                    Complete Profile
                    <Sparkles className="ml-2 h-5 w-5" />
                  </Button>
                ) : (
                  <Button
                    onClick={nextStep}
                    disabled={!canProceed()}
                    className="h-12 px-6 text-base font-medium shadow-elegant hover:shadow-elegant-lg transition-all"
                  >
                    Next
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
