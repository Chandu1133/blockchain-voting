"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Clock, User, CheckCircle, AlertCircle, Vote } from "lucide-react"
import type { Poll } from "@/hooks/usePolls"
import { usePolls } from "@/hooks/usePolls"

interface PollCardProps {
  poll: Poll
}

export function PollCard({ poll }: PollCardProps) {
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null)
  const [isVoting, setIsVoting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { vote } = usePolls()

  const totalVotes = poll.votes.reduce((sum, votes) => sum + votes, 0)
  const timeLeft = Math.max(0, poll.endTime - Date.now() / 1000)
  const hoursLeft = Math.floor(timeLeft / 3600)
  const minutesLeft = Math.floor((timeLeft % 3600) / 60)

  const handleVote = async () => {
    if (selectedCandidate === null) return

    setIsVoting(true)
    setError(null)

    try {
      await vote(poll.id, selectedCandidate)
      setSelectedCandidate(null)
    } catch (err: any) {
      setError(err.message || "Failed to cast vote")
    } finally {
      setIsVoting(false)
    }
  }

  const getVotePercentage = (votes: number) => {
    if (totalVotes === 0) return 0
    return Math.round((votes / totalVotes) * 100)
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{poll.title}</CardTitle>
            <CardDescription className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {formatAddress(poll.creator)}
              </span>
              <span className="flex items-center gap-1">
                <Vote className="h-4 w-4" />
                {totalVotes} votes
              </span>
            </CardDescription>
          </div>
          <div className="flex flex-col items-end gap-2">
            {poll.hasEnded ? <Badge variant="secondary">Ended</Badge> : <Badge variant="default">Active</Badge>}
            {!poll.hasEnded && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {hoursLeft > 0 ? `${hoursLeft}h ${minutesLeft}m` : `${minutesLeft}m`} left
              </div>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {poll.userHasVoted && (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">You have already voted in this poll</AlertDescription>
          </Alert>
        )}

        <div className="space-y-3">
          {poll.candidates.map((candidate, index) => {
            const votes = poll.votes[index]
            const percentage = getVotePercentage(votes)
            const isSelected = selectedCandidate === index

            return (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {!poll.hasEnded && !poll.userHasVoted && (
                      <input
                        type="radio"
                        name={`poll-${poll.id}`}
                        checked={isSelected}
                        onChange={() => setSelectedCandidate(index)}
                        className="h-4 w-4 text-blue-600"
                      />
                    )}
                    <span className="font-medium">{candidate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{votes} votes</span>
                    <span className="text-sm font-medium">{percentage}%</span>
                  </div>
                </div>
                <Progress value={percentage} className="h-2" />
              </div>
            )
          })}
        </div>

        {!poll.hasEnded && !poll.userHasVoted && (
          <div className="pt-4 border-t">
            <Button onClick={handleVote} disabled={selectedCandidate === null || isVoting} className="w-full" size="lg">
              {isVoting ? "Casting Vote..." : "Cast Vote"}
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-2">
              Voting requires a small gas fee and cannot be changed once submitted
            </p>
          </div>
        )}

        {poll.hasEnded && (
          <div className="pt-4 border-t">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">This poll has ended. Final results are shown above.</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
