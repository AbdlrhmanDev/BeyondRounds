"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { AuthGuard } from "@/components/auth-guard"
import { useProfile } from "@/hooks/use-profile"
import { useToast } from "@/hooks/use-toast"
import { Upload, FileText, CheckCircle, XCircle, Clock, Loader2 } from "lucide-react"
import { useDropzone } from "react-dropzone"

export default function VerifyPage() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [resubmissionReason, setResubmissionReason] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { profile, updateProfile } = useProfile()
  const { toast } = useToast()
  const router = useRouter()

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setUploadedFile(acceptedFiles[0])
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg"],
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  })

  const handleSubmit = async () => {
    if (!uploadedFile) {
      toast({
        title: "No file selected",
        description: "Please upload your medical license or ID.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // In a real app, you would upload the file to storage here
      // For now, we'll just simulate the submission
      await new Promise((resolve) => setTimeout(resolve, 2000))

      await updateProfile({
        verified_status: "pending",
      })

      toast({
        title: "Verification submitted",
        description: "Your documents have been submitted for review. We'll notify you within 24-48 hours.",
      })

      // Redirect to onboarding if this is a resubmission
      if (profile?.verified_status === "rejected") {
        router.push("/onboarding")
      }
    } catch (error) {
      toast({
        title: "Submission failed",
        description: "There was an error submitting your verification. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const getStatusIcon = () => {
    switch (profile?.verified_status) {
      case "approved":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "rejected":
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Clock className="h-5 w-5 text-yellow-600" />
    }
  }

  const getStatusBadge = () => {
    switch (profile?.verified_status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>
      default:
        return <Badge variant="secondary">Pending Review</Badge>
    }
  }

  return (
    <AuthGuard requireVerification={false}>
      <div className="min-h-screen bg-muted/30 p-4">
        <div className="container max-w-2xl mx-auto py-8">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-heading">Medical License Verification</CardTitle>
                  <CardDescription>Verify your medical credentials to join the BeyondRounds community</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusIcon()}
                  {getStatusBadge()}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {profile?.verified_status === "approved" && (
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    Your medical license has been verified! You can now proceed to complete your profile.
                  </AlertDescription>
                </Alert>
              )}

              {profile?.verified_status === "rejected" && (
                <Alert variant="destructive">
                  <XCircle className="h-4 w-4" />
                  <AlertDescription>
                    Your verification was rejected. Please review the feedback below and resubmit your documents.
                  </AlertDescription>
                </Alert>
              )}

              {profile?.verified_status === "pending" && (
                <Alert>
                  <Clock className="h-4 w-4" />
                  <AlertDescription>
                    Your documents are under review. We'll notify you within 24-48 hours.
                  </AlertDescription>
                </Alert>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Required Documents</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Please upload one of the following documents to verify your medical credentials:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Medical license certificate</li>
                    <li>• Medical degree diploma</li>
                    <li>• Hospital ID badge (both sides)</li>
                    <li>• Medical board certification</li>
                  </ul>
                </div>

                {profile?.verified_status !== "approved" && (
                  <div className="space-y-4">
                    <div
                      {...getRootProps()}
                      className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                        isDragActive
                          ? "border-primary bg-primary/5"
                          : "border-muted-foreground/25 hover:border-primary/50"
                      }`}
                    >
                      <input {...getInputProps()} />
                      <Upload className="h-8 w-8 mx-auto mb-4 text-muted-foreground" />
                      {uploadedFile ? (
                        <div className="space-y-2">
                          <div className="flex items-center justify-center space-x-2">
                            <FileText className="h-4 w-4" />
                            <span className="font-medium">{uploadedFile.name}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">File ready for upload. Click to change.</p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="font-medium">
                            {isDragActive ? "Drop your file here" : "Drag & drop your document here"}
                          </p>
                          <p className="text-sm text-muted-foreground">or click to browse (PDF, JPG, PNG up to 10MB)</p>
                        </div>
                      )}
                    </div>

                    {profile?.verified_status === "rejected" && (
                      <div className="space-y-2">
                        <Label htmlFor="reason">Reason for Resubmission</Label>
                        <Textarea
                          id="reason"
                          placeholder="Please address the feedback provided..."
                          value={resubmissionReason}
                          onChange={(e) => setResubmissionReason(e.target.value)}
                        />
                      </div>
                    )}

                    <Button onClick={handleSubmit} disabled={!uploadedFile || isSubmitting} className="w-full">
                      {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {profile?.verified_status === "rejected" ? "Resubmit Documents" : "Submit for Review"}
                    </Button>
                  </div>
                )}

                {profile?.verified_status === "approved" && (
                  <Button onClick={() => router.push("/onboarding")} className="w-full">
                    Continue to Profile Setup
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
