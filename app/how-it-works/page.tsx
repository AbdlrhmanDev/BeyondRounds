import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CheckCircle, Users, MessageCircle, Heart, Star, Calendar, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export default function HowItWorksPage() {
  const steps = [
    {
      number: 1,
      icon: CheckCircle,
      title: "Verify Your License",
      description: "Quick medical license verification to ensure our community stays doctor-only.",
      details:
        "Upload your medical license, hospital ID, or medical degree. Our team reviews submissions within 24-48 hours to maintain the integrity of our professional community.",
    },
    {
      number: 2,
      icon: Users,
      title: "Complete Your Profile",
      description: "Tell us about your interests, specialty, and what kind of social activities you enjoy.",
      details:
        "Share your location, medical specialty, interests, and social preferences. This helps our algorithm create compatible groups that share common ground.",
    },
    {
      number: 3,
      icon: Heart,
      title: "Get Matched",
      description: "Our algorithm creates small groups of 3-4 doctors based on compatibility and interests.",
      details:
        "Every week, we analyze profiles to create optimal groups. Matching considers location, interests, availability, and specialty preferences for meaningful connections.",
    },
    {
      number: 4,
      icon: MessageCircle,
      title: "Connect & Chat",
      description: "Join your group chat to plan activities and get to know each other.",
      details:
        "Use our built-in chat system to coordinate meetups, share ideas, and build relationships before meeting in person.",
    },
    {
      number: 5,
      icon: Calendar,
      title: "Meet Up",
      description: "Attend group activities and build lasting friendships with fellow medical professionals.",
      details:
        "Whether it's dinner, coffee, sports, or cultural events, meet your group in person and create meaningful connections beyond the hospital.",
    },
    {
      number: 6,
      icon: Star,
      title: "Provide Feedback",
      description: "Help us improve by sharing your experience and rating your matches.",
      details:
        "Your feedback helps us refine our matching algorithm and ensures better connections for everyone in the community.",
    },
  ]

  const faqs = [
    {
      question: "Is BeyondRounds only for doctors?",
      answer:
        "Yes, BeyondRounds is exclusively for licensed medical professionals. We verify every member's credentials to maintain a trusted community of doctors, surgeons, residents, and other medical practitioners.",
    },
    {
      question: "How are groups formed?",
      answer:
        "Our algorithm considers multiple factors including location, medical specialty, interests, availability, and social preferences to create compatible groups of 3-4 doctors. We aim for diversity while ensuring common ground for meaningful connections.",
    },
    {
      question: "What if I don't connect with my group?",
      answer:
        "Not every match will be perfect, and that's okay! Provide honest feedback after each experience to help us improve future matches. You can always get matched with new groups in subsequent weeks.",
    },
    {
      question: "How often do I get matched?",
      answer:
        "Monthly subscribers can receive up to 4 matches per month, while one-off purchases unlock your next available match. The frequency depends on your availability and preferences.",
    },
    {
      question: "What cities are you available in?",
      answer:
        "We're currently active in major German cities including Berlin, Hamburg, Munich, Frankfurt, Cologne, and Stuttgart, with plans to expand to more cities based on demand.",
    },
    {
      question: "Is this a dating app?",
      answer:
        "No, BeyondRounds is focused on building friendships and professional networks, not romantic relationships. We're about creating meaningful social connections and expanding your circle beyond the hospital.",
    },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-primary/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]"></div>

      <div className="relative z-10">
        <Navigation />

        <main>
          {/* Hero Section */}
          <section className="py-24">
            <div className="container text-center">
              <Badge variant="secondary" className="mb-8 px-4 py-2 text-sm font-medium">
                <Sparkles className="w-4 h-4 mr-2" />
                Simple Process, Meaningful Connections
              </Badge>
              <h1 className="font-heading text-5xl md:text-7xl font-bold mb-8 text-balance leading-tight">
                How BeyondRounds
                <span className="text-primary block mt-2"> Works</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty leading-relaxed">
                From verification to lasting friendships in six simple steps
              </p>
              <Button size="lg" className="text-lg px-8 py-6 shadow-elegant-lg" asChild>
                <Link href="/auth/signup">
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </section>

          {/* Steps Section */}
          <section className="py-24 bg-muted/30">
            <div className="container">
              <div className="grid gap-8 max-w-6xl mx-auto">
                {steps.map((step, index) => (
                  <Card
                    key={step.number}
                    className="overflow-hidden shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm"
                  >
                    <CardContent className="p-0">
                      <div className="flex flex-col lg:flex-row">
                        <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-12 lg:w-1/3 flex flex-col items-center justify-center text-center">
                          <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-elegant">
                            <step.icon className="w-10 h-10 text-primary-foreground" />
                          </div>
                          <Badge variant="secondary" className="mb-4 px-3 py-1 text-sm font-medium">
                            Step {step.number}
                          </Badge>
                          <h3 className="font-heading text-2xl font-bold">{step.title}</h3>
                        </div>
                        <div className="p-12 lg:w-2/3">
                          <p className="text-xl font-medium mb-6 leading-relaxed">{step.description}</p>
                          <p className="text-lg text-muted-foreground leading-relaxed">{step.details}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-24">
            <div className="container">
              <div className="text-center mb-20">
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
                <p className="text-xl text-muted-foreground">Everything you need to know about BeyondRounds</p>
              </div>

              <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="space-y-4">
                  {faqs.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`item-${index}`}
                      className="border border-border/50 rounded-xl px-6 bg-background/80 backdrop-blur-sm shadow-elegant"
                    >
                      <AccordionTrigger className="text-left font-medium text-lg py-6 hover:no-underline">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-24">
            <div className="container text-center">
              <Card className="shadow-elegant-lg border-0 bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground max-w-4xl mx-auto">
                <CardContent className="pt-16 pb-16 px-8">
                  <div className="flex justify-center mb-8">
                    <div className="p-4 rounded-2xl bg-primary-foreground/20">
                      <Heart className="h-12 w-12" />
                    </div>
                  </div>
                  <h2 className="font-heading text-4xl md:text-5xl font-bold mb-8">Ready to Get Started?</h2>
                  <p className="text-xl md:text-2xl mb-12 opacity-90 leading-relaxed max-w-2xl mx-auto">
                    Join the community of medical professionals building meaningful connections.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <Button variant="secondary" size="lg" className="text-lg px-8 py-6 shadow-elegant-lg" asChild>
                      <Link href="/auth/signup">
                        Join Now
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="text-lg px-8 py-6 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                      asChild
                    >
                      <Link href="/pricing">View Pricing</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  )
}
