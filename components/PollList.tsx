"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { RefreshCw, Vote, AlertCircle } from "lucide-react"
import { usePolls } from "@/hooks/usePolls"
import { PollCard } from "./PollCard"

export function PollList() {
  const { polls, loading, error, refetch } = usePolls()

  if (loading) {
    return (
      <Card className="w-full">
        <CardContent className="flex items-center justify-center py-8">
          <div className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4 animate-spin" />
            <span>Loading polls...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="w-full">
        <CardContent className="py-8">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
          <Button onClick={refetch} className="mt-4 w-full">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Active Polls</h2>
          <p className="text-muted-foreground">
            {polls.length} {polls.length === 1 ? "poll" : "polls"} available
          </p>
        </div>
        <Button onClick={refetch} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {polls.length === 0 ? (
        <Card className="w-full">
          <CardHeader className="text-center">
            <Vote className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <CardTitle>No Polls Available</CardTitle>
            <CardDescription>Be the first to create a poll! Use the form above to get started.</CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="space-y-6">
          {polls.map((poll) => (
            <PollCard key={poll.id} poll={poll} />
          ))}
        </div>
      )}
    </div>
  )
}
