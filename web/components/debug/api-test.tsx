"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function ApiTest() {
  const [result, setResult] = useState<string>("")
  const [loading, setLoading] = useState(false)

  const testConnection = async () => {
    setLoading(true)
    setResult("")

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
      console.log("Testing API connection to:", apiUrl)

      // Test health endpoint first
      const healthResponse = await fetch(`${apiUrl}/health`)
      console.log("Health response status:", healthResponse.status)
      console.log("Health response headers:", Object.fromEntries(healthResponse.headers.entries()))

      if (healthResponse.ok) {
        const healthData = await healthResponse.text()
        console.log("Health response body:", healthData)
        setResult(`✅ API Connection Successful!\n\nHealth Check Response:\n${healthData}`)
      } else {
        const errorText = await healthResponse.text()
        setResult(`❌ API Connection Failed!\n\nStatus: ${healthResponse.status}\nResponse: ${errorText}`)
      }
    } catch (error) {
      console.error("Connection test error:", error)
      setResult(`❌ Connection Error: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>API Connection Test</CardTitle>
        <CardDescription>Test the connection to your Go backend API</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-2">
            API URL: {process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"}
          </p>
          <Button onClick={testConnection} disabled={loading}>
            {loading ? "Testing..." : "Test API Connection"}
          </Button>
        </div>

        {result && (
          <Alert>
            <AlertDescription>
              <pre className="whitespace-pre-wrap text-sm">{result}</pre>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  )
}
