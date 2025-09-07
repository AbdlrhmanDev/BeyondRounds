import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, Users, Shield, Target, Linkedin, Twitter } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Authentic Connections",
      description: "We believe in fostering genuine relationships that go beyond professional networking.",
    },
    {
      icon: Users,
      title: "Community First",
      description: "Building a supportive community where medical professionals can thrive socially.",
    },
    {
      icon: Shield,
      title: "Trust & Safety",
      description: "Maintaining a verified, secure environment exclusively for medical professionals.",
    },
    {
      icon: Target,
      title: "Quality Matches",
      description: "Focusing on meaningful compatibility rather than quantity of connections.",
    },
  ]

  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "Co-Founder & CEO",
      specialty: "Emergency Medicine",
      bio: "Former ER physician who experienced firsthand the isolation that can come with medical careers.",
      avatar: "/doctor-woman.png",
    },
    {
      name: "Dr. Michael Rodriguez",
      role: "Co-Founder & CTO",
      specialty: "Internal Medicine",
      bio: "Physician-turned-technologist passionate about using technology to improve doctors' lives.",
      avatar: "/doctor-man.png",
    },
    {
      name: "Lisa Thompson",
      role: "Head of Community",
      specialty: "Healthcare Operations",
      bio: "Healthcare operations expert dedicated to creating inclusive, welcoming communities.",
      avatar: "/doctor-woman-2.jpg",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-background to-muted/30">
          <div className="container text-center">
            <Badge variant="secondary" className="mb-6">
              Our Story
            </Badge>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-balance">More Than Medicine</h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
              BeyondRounds was born from a simple observation: doctors are some of the most dedicated, interesting
              people in the world, but their demanding careers often leave little time for meaningful social connections
              outside the hospital.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  We're on a mission to help medical professionals build meaningful relationships and create a life
                  beyond their medical practice. Because being a doctor is what you do, not who you are.
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  Through carefully curated matches and thoughtfully designed experiences, we're building a community
                  where doctors can be themselves, explore their interests, and form lasting friendships.
                </p>
                <Button size="lg" asChild>
                  <Link href="/auth/signup">Join Our Community</Link>
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {values.map((value) => (
                  <Card key={value.title}>
                    <CardContent className="p-6 text-center">
                      <value.icon className="h-8 w-8 text-primary mx-auto mb-4" />
                      <h3 className="font-semibold mb-2">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What We're Not Section */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">What We're Not</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-3 text-red-600">❌ Not a Dating App</h3>
                    <p className="text-sm text-muted-foreground">
                      We're focused on friendships and professional connections, not romantic relationships.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-3 text-red-600">❌ Not Networking</h3>
                    <p className="text-sm text-muted-foreground">
                      While professional connections may form, our primary focus is on personal friendships.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-3 text-red-600">❌ Not Work-Related</h3>
                    <p className="text-sm text-muted-foreground">
                      This is about your life outside medicine - hobbies, interests, and personal growth.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-3 text-red-600">❌ Not Impersonal</h3>
                    <p className="text-sm text-muted-foreground">
                      We prioritize quality connections over quantity, with small, curated groups.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-lg text-muted-foreground">
                Medical professionals and community builders passionate about connection
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {team.map((member) => (
                <Card key={member.name}>
                  <CardContent className="p-6 text-center">
                    <Avatar className="w-20 h-20 mx-auto mb-4">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                      <AvatarFallback>
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-1">{member.role}</p>
                    <p className="text-sm text-muted-foreground mb-3">{member.specialty}</p>
                    <p className="text-sm text-muted-foreground mb-4">{member.bio}</p>
                    <div className="flex justify-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Linkedin className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Twitter className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Ready to Connect?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join a community of medical professionals who understand the importance of life beyond medicine.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/auth/signup">Get Started Today</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
