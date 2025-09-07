import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="py-20">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
            <p className="text-lg text-muted-foreground">Last updated: January 2024</p>
          </div>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Acceptance of Terms</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>
                  By accessing and using BeyondRounds ("the Service"), you accept and agree to be bound by the terms and
                  provision of this agreement. If you do not agree to abide by the above, please do not use this
                  service.
                </p>
                <p>
                  BeyondRounds is a social platform exclusively for licensed medical professionals to connect and build
                  meaningful relationships outside of their professional practice.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Eligibility</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>To use BeyondRounds, you must:</p>
                <ul>
                  <li>Be a licensed medical professional (doctor, physician, surgeon, or equivalent)</li>
                  <li>Be at least 18 years of age</li>
                  <li>Provide accurate and complete information during registration</li>
                  <li>Maintain the confidentiality of your account credentials</li>
                  <li>Comply with all applicable laws and regulations</li>
                </ul>
                <p>
                  We reserve the right to verify your medical credentials and may suspend or terminate accounts that do
                  not meet our eligibility requirements.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>User Conduct</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>
                  You agree to use BeyondRounds in a respectful and appropriate manner. Prohibited conduct includes:
                </p>
                <ul>
                  <li>Harassment, bullying, or discriminatory behavior</li>
                  <li>Sharing inappropriate, offensive, or illegal content</li>
                  <li>Impersonating others or providing false information</li>
                  <li>Using the platform for commercial or promotional purposes without permission</li>
                  <li>Attempting to access other users' accounts or private information</li>
                  <li>Disrupting the normal flow of dialogue or activities</li>
                  <li>Violating any applicable laws or regulations</li>
                </ul>
                <p>
                  Violation of these guidelines may result in warnings, temporary suspension, or permanent account
                  termination.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Privacy and Data Protection</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>
                  Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your
                  information when you use our Service. By using BeyondRounds, you agree to the collection and use of
                  information in accordance with our Privacy Policy.
                </p>
                <p>
                  You are responsible for maintaining the confidentiality of any information shared within groups and
                  respecting the privacy of other members.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Subscription and Payments</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>
                  BeyondRounds offers both subscription-based and one-time payment options for accessing our matching
                  services:
                </p>
                <ul>
                  <li>
                    <strong>Monthly Subscription:</strong> Provides ongoing access to matching services with automatic
                    renewal
                  </li>
                  <li>
                    <strong>One-Off Purchases:</strong> Single-use access to unlock additional matches
                  </li>
                </ul>
                <p>
                  All payments are processed securely through our payment partners. Subscription fees are charged in
                  advance and are non-refundable except as required by law. You may cancel your subscription at any
                  time, and the cancellation will take effect at the end of your current billing period.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Intellectual Property</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>
                  The Service and its original content, features, and functionality are and will remain the exclusive
                  property of BeyondRounds and its licensors. The Service is protected by copyright, trademark, and
                  other laws. Our trademarks and trade dress may not be used without our prior written consent.
                </p>
                <p>
                  You retain ownership of any content you submit to the Service, but you grant us a license to use,
                  modify, and display such content as necessary to provide the Service.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Limitation of Liability</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>
                  BeyondRounds facilitates connections between medical professionals but is not responsible for the
                  actions, conduct, or safety of users during in-person meetings or interactions. Users participate in
                  activities and meetings at their own risk.
                </p>
                <p>
                  To the maximum extent permitted by law, BeyondRounds shall not be liable for any indirect, incidental,
                  special, consequential, or punitive damages, or any loss of profits or revenues.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Termination</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>
                  We may terminate or suspend your account and access to the Service immediately, without prior notice
                  or liability, for any reason whatsoever, including without limitation if you breach the Terms.
                </p>
                <p>
                  Upon termination, your right to use the Service will cease immediately. All provisions of the Terms
                  which by their nature should survive termination shall survive termination.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>If you have any questions about these Terms of Service, please contact us at:</p>
                <p>
                  <strong>Email:</strong> legal@beyondrounds.com
                  <br />
                  <strong>Address:</strong> BeyondRounds GmbH, Friedrichstraße 123, 10117 Berlin, Germany
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
