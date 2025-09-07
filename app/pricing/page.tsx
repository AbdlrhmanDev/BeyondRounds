"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Heart, Sparkles, Star, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function PricingPage() {
  const plans = [
    {
      name: "Monthly Membership",
      price: "€14.99",
      period: "per month",
      description: "Perfect for regular social connections",
      features: [
        "Up to 4 matches per month",
        "Access to group chats",
        "Event planning tools",
        "Community support",
        "Cancel anytime",
      ],
      popular: true,
      ctaText: "Subscribe Monthly",
      ctaAction: () => {
        // Placeholder for Stripe integration
        alert("Stripe checkout coming soon")
      },
    },
    {
      name: "One-Off Match",
      price: "€9.99",
      period: "one time",
      description: "Try it out or get an extra match",
      features: ["Unlock next match", "Access to group chat", "Event planning tools", "Valid for 30 days"],
      popular: false,
      ctaText: "Buy One-Off",
      ctaAction: () => {
        // Placeholder for Stripe integration
        alert("Stripe checkout coming soon")
      },
    },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-primary/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]"></div>

      <div className="relative z-10">
        <Navigation />

        <main className="py-24">
          <div className="container">
            {/* Header */}
            <div className="text-center mb-20">
              <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium">
                <Sparkles className="w-4 h-4 mr-2" />
                Simple, Transparent Pricing
              </Badge>
              <h1 className="font-heading text-5xl md:text-6xl font-bold mb-8 text-balance">Choose Your Plan</h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
                Flexible pricing options to help you connect with fellow medical professionals
              </p>
            </div>

            {/* Pricing Cards */}
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
              {plans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`relative shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm ${
                    plan.popular ? "ring-2 ring-primary/20 shadow-elegant-lg" : ""
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground px-4 py-2 text-sm font-medium shadow-elegant">
                        <Star className="w-4 h-4 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-8 pt-8">
                    <div className="flex justify-center mb-6">
                      <div className="p-4 rounded-2xl bg-primary/10">
                        <Heart className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <CardTitle className="text-3xl font-heading font-bold">{plan.name}</CardTitle>
                    <CardDescription className="text-lg text-muted-foreground mt-2">{plan.description}</CardDescription>
                    <div className="mt-6">
                      <span className="text-5xl font-bold font-heading">{plan.price}</span>
                      <span className="text-xl text-muted-foreground ml-2">{plan.period}</span>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-8 pb-8">
                    <ul className="space-y-4">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center space-x-4">
                          <div className="p-1 rounded-full bg-primary/10">
                            <Check className="h-4 w-4 text-primary" />
                          </div>
                          <span className="text-base font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      size="lg"
                      className={`w-full text-base font-medium h-12 shadow-elegant hover:shadow-elegant-lg transition-all ${
                        plan.popular ? "" : "variant-outline bg-background/50 border-border/50"
                      }`}
                      variant={plan.popular ? "default" : "outline"}
                      onClick={plan.ctaAction}
                    >
                      {plan.ctaText}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* FAQ Section */}
            <div className="max-w-4xl mx-auto">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-12">
                Frequently Asked Questions
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardContent className="pt-8 pb-6 px-6">
                    <h3 className="font-heading font-semibold text-lg mb-3">How does matching work?</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Our algorithm creates small groups of 3-4 doctors based on your location, interests, availability,
                      and preferences. You'll be matched with compatible colleagues for meaningful connections.
                    </p>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardContent className="pt-8 pb-6 px-6">
                    <h3 className="font-heading font-semibold text-lg mb-3">Can I cancel my subscription?</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Yes, you can cancel your monthly subscription at any time. You'll continue to have access until
                      the end of your current billing period.
                    </p>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardContent className="pt-8 pb-6 px-6">
                    <h3 className="font-heading font-semibold text-lg mb-3">What if I don't like my matches?</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We continuously improve our matching algorithm based on feedback. If you're not satisfied, you can
                      provide feedback to help us make better matches in the future.
                    </p>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardContent className="pt-8 pb-6 px-6">
                    <h3 className="font-heading font-semibold text-lg mb-3">Is there a free trial?</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We offer a one-off match option to try our service before committing to a monthly subscription.
                      This lets you experience the full BeyondRounds experience.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* CTA Section */}
            <div className="mt-24 text-center">
              <Card className="shadow-elegant-lg border-0 bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground max-w-3xl mx-auto">
                <CardContent className="pt-12 pb-12 px-8">
                  <div className="flex justify-center mb-6">
                    <div className="p-4 rounded-2xl bg-primary-foreground/20">
                      <Heart className="h-10 w-10" />
                    </div>
                  </div>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Ready to Connect?</h2>
                  <p className="text-xl mb-8 opacity-90 leading-relaxed">
                    Join hundreds of medical professionals building meaningful relationships.
                  </p>
                  <Button size="lg" variant="secondary" className="text-lg px-8 py-6 shadow-elegant-lg" asChild>
                    <Link href="/auth/signup">
                      Get Started Today
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  )
}
