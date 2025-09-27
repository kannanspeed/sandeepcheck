"use client"

import Link from "next/link"
import { Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useSearchParams } from "next/navigation"

function AuthCodeErrorContent() {
  const searchParams = useSearchParams()
  const error = searchParams.get('error')
  const description = searchParams.get('description')

  const getErrorMessage = () => {
    switch (error) {
      case 'otp_expired':
        return {
          title: "Link Expired",
          message: "The confirmation link has expired. Please request a new one.",
          action: "Request New Link"
        }
      case 'exchange_failed':
        return {
          title: "Confirmation Failed",
          message: description || "There was an error confirming your email.",
          action: "Try Again"
        }
      case 'no_code':
        return {
          title: "Invalid Link",
          message: "The confirmation link is invalid or malformed.",
          action: "Try Again"
        }
      default:
        return {
          title: "Authentication Error",
          message: "There was an error processing your authentication request.",
          action: "Try Again"
        }
    }
  }

  const errorInfo = getErrorMessage()

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-destructive">{errorInfo.title}</CardTitle>
          <CardDescription>
            {errorInfo.message}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Common solutions:
          </p>
          <ul className="text-sm text-muted-foreground space-y-1 ml-4">
            <li>• Check if the link has expired (links expire after 1 hour)</li>
            <li>• Make sure you&apos;re using the latest email confirmation link</li>
            <li>• Try signing up again with a fresh email</li>
            <li>• Check your spam folder for the confirmation email</li>
          </ul>
          <div className="flex flex-col space-y-2">
            <Button asChild>
              <Link href="/login">
                {errorInfo.action}
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/">
                Go Home
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function AuthCodeError() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Loading...</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Loading error information...</p>
          </CardContent>
        </Card>
      </div>
    }>
      <AuthCodeErrorContent />
    </Suspense>
  )
}

