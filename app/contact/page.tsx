import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Mail, MessageCircle, MapPin, Send, Clock, Sparkles } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-primary/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]"></div>

      <div className="relative z-10">
        <Navigation />

        <main className="py-24">
          <div className="container max-w-6xl">
            {/* Header */}
            <div className="text-center mb-20">
              <Badge variant="secondary" className="mb-8 px-4 py-2 text-sm font-medium">
                <Sparkles className="w-4 h-4 mr-2" />
                Get in Touch
              </Badge>
              <h1 className="font-heading text-5xl md:text-6xl font-bold mb-8 text-balance">Contact Us</h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
                Have questions about BeyondRounds? We're here to help you connect with fellow medical professionals.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm">
                <CardHeader className="pb-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 rounded-xl bg-primary/10">
                      <MessageCircle className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-heading">Send us a message</CardTitle>
                  </div>
                  <CardDescription className="text-lg">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="firstName" className="text-base font-medium">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        placeholder="Enter your first name"
                        className="h-12 bg-background/50 border-border/50"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="lastName" className="text-base font-medium">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        placeholder="Enter your last name"
                        className="h-12 bg-background/50 border-border/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-base font-medium">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email address"
                      className="h-12 bg-background/50 border-border/50"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="subject" className="text-base font-medium">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      placeholder="What's this about?"
                      className="h-12 bg-background/50 border-border/50"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="message" className="text-base font-medium">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us how we can help you..."
                      rows={6}
                      className="bg-background/50 border-border/50 resize-none"
                    />
                  </div>

                  <Button
                    size="lg"
                    className="w-full text-base font-medium shadow-elegant hover:shadow-elegant-lg transition-all"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <div className="space-y-8">
                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="p-3 rounded-xl bg-primary/10">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-semibold">Email Support</h3>
                        <p className="text-muted-foreground">Get help via email</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="font-medium">General Support</p>
                        <p className="text-muted-foreground">support@beyondrounds.com</p>
                      </div>
                      <div>
                        <p className="font-medium">Technical Issues</p>
                        <p className="text-muted-foreground">tech@beyondrounds.com</p>
                      </div>
                      <div>
                        <p className="font-medium">Privacy & Legal</p>
                        <p className="text-muted-foreground">legal@beyondrounds.com</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="p-3 rounded-xl bg-primary/10">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-semibold">Response Times</h3>
                        <p className="text-muted-foreground">When to expect our reply</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                        <span className="font-medium">General Inquiries</span>
                        <Badge variant="secondary">24 hours</Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                        <span className="font-medium">Technical Support</span>
                        <Badge variant="secondary">12 hours</Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                        <span className="font-medium">Urgent Issues</span>
                        <Badge variant="default">4 hours</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="p-3 rounded-xl bg-primary/10">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-semibold">Office Location</h3>
                        <p className="text-muted-foreground">Visit us in Berlin</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="font-medium">BeyondRounds GmbH</p>
                      <p className="text-muted-foreground">Friedrichstraße 123</p>
                      <p className="text-muted-foreground">10117 Berlin, Germany</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="mt-24">
              <div className="text-center mb-16">
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Frequently Asked Questions</h2>
                <p className="text-xl text-muted-foreground">Quick answers to common questions</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <h3 className="font-heading font-semibold text-lg mb-3">How do I get verified?</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Upload your medical license or hospital ID during registration. Our team reviews all submissions
                      within 24-48 hours.
                    </p>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <h3 className="font-heading font-semibold text-lg mb-3">Can I cancel my subscription?</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Yes, you can cancel anytime from your settings. You'll retain access until the end of your billing
                      period.
                    </p>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <h3 className="font-heading font-semibold text-lg mb-3">How does matching work?</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Our algorithm considers your location, interests, availability, and preferences to create
                      compatible groups of 3-4 doctors.
                    </p>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <h3 className="font-heading font-semibold text-lg mb-3">Is my data secure?</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Absolutely. We use enterprise-grade encryption and follow strict data protection regulations to
                      keep your information safe.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  )
}
