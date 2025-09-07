import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="py-20">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-lg text-muted-foreground">Last updated: January 2024</p>
          </div>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Information We Collect</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>
                  At BeyondRounds, we collect information that you provide directly to us, such as when you create an
                  account, complete your profile, participate in group chats, or contact us for support.
                </p>
                <h4>Personal Information</h4>
                <ul>
                  <li>Name, email address, and contact information</li>
                  <li>Medical license information and verification documents</li>
                  <li>Professional details including specialty and location</li>
                  <li>Interests, preferences, and availability</li>
                  <li>Profile photos and other content you choose to share</li>
                </ul>
                <h4>Usage Information</h4>
                <ul>
                  <li>How you interact with our platform and services</li>
                  <li>Messages and communications within groups</li>
                  <li>Device information and technical data</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>How We Use Your Information</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>We use the information we collect to:</p>
                <ul>
                  <li>Provide, maintain, and improve our services</li>
                  <li>Verify your medical credentials and maintain platform integrity</li>
                  <li>Match you with compatible groups based on your preferences</li>
                  <li>Facilitate communication between group members</li>
                  <li>Send you important updates about your account and groups</li>
                  <li>Ensure safety and prevent misuse of our platform</li>
                  <li>Comply with legal obligations and protect our rights</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Information Sharing</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>
                  We do not sell, trade, or otherwise transfer your personal information to third parties without your
                  consent, except in the following circumstances:
                </p>
                <ul>
                  <li>
                    <strong>Within Groups:</strong> Your first name, specialty, and selected interests are shared with
                    your matched group members
                  </li>
                  <li>
                    <strong>Service Providers:</strong> We may share information with trusted third-party service
                    providers who assist us in operating our platform
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> We may disclose information when required by law or to protect
                    our rights and safety
                  </li>
                  <li>
                    <strong>Business Transfers:</strong> In the event of a merger or acquisition, user information may
                    be transferred as part of the business assets
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Security</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information
                  against unauthorized access, alteration, disclosure, or destruction. This includes:
                </p>
                <ul>
                  <li>Encryption of data in transit and at rest</li>
                  <li>Regular security assessments and updates</li>
                  <li>Access controls and authentication measures</li>
                  <li>Staff training on data protection practices</li>
                </ul>
                <p>
                  However, no method of transmission over the internet or electronic storage is 100% secure, and we
                  cannot guarantee absolute security.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your Rights</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>You have the right to:</p>
                <ul>
                  <li>Access and review your personal information</li>
                  <li>Correct inaccurate or incomplete information</li>
                  <li>Delete your account and associated data</li>
                  <li>Restrict or object to certain processing activities</li>
                  <li>Data portability where technically feasible</li>
                  <li>Withdraw consent for optional data processing</li>
                </ul>
                <p>To exercise these rights, please contact us at privacy@beyondrounds.com.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Us</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p>If you have any questions about this Privacy Policy or our data practices, please contact us at:</p>
                <p>
                  <strong>Email:</strong> privacy@beyondrounds.com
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
