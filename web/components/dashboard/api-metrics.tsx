"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"

const data = [
  { name: "00:00", requests: 400, errors: 24 },
  { name: "04:00", requests: 300, errors: 13 },
  { name: "08:00", requests: 200, errors: 8 },
  { name: "12:00", requests: 278, errors: 39 },
  { name: "16:00", requests: 189, errors: 48 },
  { name: "20:00", requests: 239, errors: 38 },
  { name: "24:00", requests: 349, errors: 43 },
]

export function ApiMetrics() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>API Performance</CardTitle>
        <CardDescription>Request volume and error rates over the last 24 hours</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="requests" stroke="#8884d8" strokeWidth={2} name="Requests" />
            <Line type="monotone" dataKey="errors" stroke="#82ca9d" strokeWidth={2} name="Errors" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
