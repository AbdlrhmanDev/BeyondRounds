import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import {
  Search,
  HelpCircle,
  Users,
  Shield,
  CreditCard,
  MessageCircle,
  Settings,
  FileText,
  Sparkles,
  ArrowRight,
  BookOpen,
} from "lucide-react"
import Link from "next/link"

export default function HelpPage() {
  const categories = [
    {
      icon: Users,
      title: "Getting Started",
      description: "Learn the basics of BeyondRounds",
      articles: 8,
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Shield,
      title: "Account & Verification",
      description: "Manage your account and verification process",
      articles: 6,
      color: "bg-green-100 text-green-600",
    },
    {
      icon: MessageCircle,
      title: "Groups & Matching",
      description: "Understanding how groups and matching work",
      articles: 12,
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: CreditCard,
      title: "Billing & Subscriptions",
      description: "Payment, billing, and subscription help",
      articles: 5,
      color: "bg-orange-100 text-orange-600",
    },
    {
      icon: Settings,
      title: "Settings & Privacy",
      description: "Customize your experience and privacy",
      articles: 7,
      color: "bg-pink-100 text-pink-600",
    },
    {
      icon: FileText,
      title: "Policies & Legal",
      description: "Terms, privacy policy, and legal information",
      articles: 4,
      color: "bg-gray-100 text-gray-600",
    },
  ]

  const popularArticles = [
    {
      title: "How to get verified as a medical professional",
      category: "Account & Verification",
      readTime: "3 min read",
    },
    {
      title: "Understanding the matching algorithm",
      category: "Groups & Matching",
      readTime: "5 min read",
    },
    {
      title: "Setting up your profile for better matches",
      category: "Getting Started",
      readTime: "4 min read",
    },
    {
      title: "Managing your subscription and billing",
      category: "Billing & Subscriptions",
      readTime: "2 min read",
    },
    {
      title: "Privacy settings and data control",
      category: "Settings & Privacy",
      readTime: "3 min read",
    },
  ]

  const faqs = [
    {
      question: "How long does verification take?",
      answer:
        "Medical license verification typically takes 24-48 hours. Our team reviews all submissions manually to ensure the integrity of our community. You'll receive an email notification once your verification is complete.",
    },
    {
      question: "Can I change my matching preferences?",
      answer:
        "Yes, you can update your matching preferences anytime in your settings. Changes will take effect for your next match. This includes your specialty preferences, availability, and social activity preferences.",
    },
    {
      question: "What if I don't like my group match?",
      answer:
        "Not every match will be perfect! You can provide feedback after each group experience to help improve future matches. You can also adjust your preferences to get better matches going forward.",
    },
    {
      question: "How do I cancel my subscription?",
      answer:
        "You can cancel your subscription anytime from your account settings. Your access will continue until the end of your current billing period, and you won't be charged for the next cycle.",
    },
    {
      question: "Is my personal information secure?",
      answer:
        "Absolutely. We use enterprise-grade encryption, follow GDPR compliance, and never share your personal information with third parties. Your data is stored securely and you have full control over what information is visible to other members.",
    },
    {
      question: "Can I use BeyondRounds in multiple cities?",
      answer:
        "Yes! If you work in multiple cities or relocate, you can update your location in settings. You'll be matched with doctors in your current city based on your updated location.",
    },
  ]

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
                Help Center
              </Badge>
              <h1 className="font-heading text-5xl md:text-6xl font-bold mb-8 text-balance">How can we help you?</h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed mb-12">
                Find answers to your questions and learn how to make the most of BeyondRounds.
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search for help articles..."
                    className="h-14 pl-12 pr-4 text-lg bg-background/80 backdrop-blur-sm border-border/50 shadow-elegant"
                  />
                </div>
              </div>
            </div>

            {/* Help Categories */}
            <div className="mb-20">
              <h2 className="font-heading text-3xl font-bold text-center mb-12">Browse by Category</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((category) => (
                  <Card
                    key={category.title}
                    className="shadow-elegant border-0 bg-background/80 backdrop-blur-sm hover:shadow-elegant-lg transition-all cursor-pointer group"
                  >
                    <CardContent className="p-8">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className={`p-3 rounded-xl ${category.color}`}>
                          <category.icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-heading text-xl font-semibold group-hover:text-primary transition-colors">
                            {category.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">{category.articles} articles</p>
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-4">{category.description}</p>
                      <div className="flex items-center text-primary font-medium group-hover:translate-x-1 transition-transform">
                        <span>Browse articles</span>
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Popular Articles */}
            <div className="mb-20">
              <h2 className="font-heading text-3xl font-bold text-center mb-12">Popular Articles</h2>
              <Card className="shadow-elegant-lg border-0 bg-background/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="space-y-4">
                    {popularArticles.map((article, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <BookOpen className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                              {article.title}
                            </h3>
                            <div className="flex items-center space-x-3 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {article.category}
                              </Badge>
                              <span className="text-sm text-muted-foreground">{article.readTime}</span>
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* FAQ Section */}
            <div className="mb-20">
              <h2 className="font-heading text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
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

            {/* Contact Support */}
            <div className="text-center">
              <Card className="shadow-elegant-lg border-0 bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground max-w-3xl mx-auto">
                <CardContent className="pt-12 pb-12 px-8">
                  <div className="flex justify-center mb-6">
                    <div className="p-4 rounded-2xl bg-primary-foreground/20">
                      <HelpCircle className="h-10 w-10" />
                    </div>
                  </div>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Still need help?</h2>
                  <p className="text-xl mb-8 opacity-90 leading-relaxed">
                    Can't find what you're looking for? Our support team is here to help.
                  </p>
                  <Button size="lg" variant="secondary" className="text-lg px-8 py-6 shadow-elegant-lg" asChild>
                    <Link href="/contact">
                      Contact Support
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
