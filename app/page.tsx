import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, MessageCircle, MapPin, Star, CheckCircle, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const cities = [
    { name: "Berlin", count: "120+ doctors" },
    { name: "Hamburg", count: "85+ doctors" },
    { name: "Munich", count: "95+ doctors" },
    { name: "Frankfurt", count: "70+ doctors" },
    { name: "Cologne", count: "60+ doctors" },
    { name: "Stuttgart", count: "45+ doctors" },
  ]

  const steps = [
    {
      icon: CheckCircle,
      title: "Verify Your License",
      description: "Quick medical license verification to ensure our community stays doctor-only.",
    },
    {
      icon: Users,
      title: "Complete Your Profile",
      description: "Tell us about your interests, specialty, and what kind of social activities you enjoy.",
    },
    {
      icon: Heart,
      title: "Get Matched",
      description: "Our algorithm creates small groups of 3-4 doctors based on compatibility and interests.",
    },
    {
      icon: MessageCircle,
      title: "Connect & Meet",
      description: "Chat with your group, plan activities, and build meaningful friendships.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="container relative text-center">
          <Badge variant="secondary" className="mb-8 px-4 py-2 text-sm font-medium shadow-elegant">
            <Sparkles className="w-4 h-4 mr-2" />
            For Medical Professionals Only
          </Badge>
          <h1 className="font-heading text-5xl md:text-7xl font-black mb-8 text-balance leading-tight">
            Where Doctors Meet
            <span className="text-emerald-600 block mt-2"> Beyond the Hospital</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty leading-relaxed">
            Join a premium social club connecting medical professionals for meaningful relationships, shared
            experiences, and life beyond medicine.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="text-lg px-8 py-6 shadow-elegant-lg group" asChild>
              <Link href="/auth/signup">
                Join Now
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 shadow-elegant bg-transparent" asChild>
              <Link href="/how-it-works">How it Works</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-balance">Simple Steps to Connect</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              From verification to meaningful connections in just a few steps
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <Card
                key={index}
                className="text-center shadow-elegant hover:shadow-elegant-lg transition-all duration-300 hover:-translate-y-1 border-0"
              >
                <CardContent className="pt-8 pb-6 px-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cities Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Active in Major Cities</h2>
            <p className="text-lg text-muted-foreground">Growing communities of medical professionals across Germany</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cities.map((city) => (
              <Card key={city.name} className="hover:shadow-md transition-shadow border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <div>
                        <h3 className="font-semibold">{city.name}</h3>
                        <p className="text-sm text-muted-foreground">{city.count}</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Active</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">What Doctors Are Saying</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Sarah M.",
                specialty: "Cardiology",
                content:
                  "Finally found my tribe! The connections I've made through BeyondRounds have enriched my life beyond measure.",
                rating: 5,
              },
              {
                name: "Dr. Michael K.",
                specialty: "Emergency Medicine",
                content:
                  "Great way to meet like-minded colleagues outside the hospital setting. The group activities are always fun.",
                rating: 5,
              },
              {
                name: "Dr. Lisa R.",
                specialty: "Pediatrics",
                content:
                  "Love how easy it is to connect with other doctors who share similar interests. Highly recommend!",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-0">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.specialty}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-medical"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-accent/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(21,128,61,0.15),transparent_60%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(132,204,22,0.1),transparent_50%)]"></div>

        <div className="container relative">
          <Card className="max-w-4xl mx-auto shadow-medical border-0 bg-card/95 backdrop-blur-sm">
            <CardContent className="pt-16 pb-16 px-12 text-center">
              <div className="flex justify-center mb-8">
                <div className="p-6 rounded-3xl bg-primary/10 shadow-elegant">
                  <Heart className="h-12 w-12 text-primary" />
                </div>
              </div>

              <h2 className="font-heading text-4xl md:text-6xl font-bold mb-8 text-balance text-foreground">
                Ready to Connect?
              </h2>

              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty leading-relaxed">
                Join hundreds of medical professionals building meaningful connections beyond the hospital.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button
                  size="lg"
                  className="text-lg px-10 py-7 shadow-elegant-lg hover:shadow-medical group bg-primary hover:bg-primary/90 text-primary-foreground"
                  asChild
                >
                  <Link href="/auth/signup">
                    Get Started Today
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-10 py-7 shadow-elegant bg-background/80 border-primary/20 hover:bg-primary/5"
                  asChild
                >
                  <Link href="/how-it-works">Learn More</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
