"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, X, Clock, AlertCircle, CheckCircle } from "lucide-react"
import { usePolls } from "@/hooks/usePolls"

export function CreatePoll() {
  const [title, setTitle] = useState("")
  const [candidates, setCandidates] = useState(["", ""])
  const [duration, setDuration] = useState(60)
  const [isCreating, setIsCreating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const { createPoll } = usePolls()

  const addCandidate = () => {
    if (candidates.length < 10) {
      setCandidates([...candidates, ""])
    }
  }

  const removeCandidate = (index: number) => {
    if (candidates.length > 2) {
      setCandidates(candidates.filter((_, i) => i !== index))
    }
  }

  const updateCandidate = (index: number, value: string) => {
    const updated = [...candidates]
    updated[index] = value
    setCandidates(updated)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(false)

    // Validation
    if (!title.trim()) {
      setError("Poll title is required")
      return
    }

    const validCandidates = candidates.filter((c) => c.trim())
    if (validCandidates.length < 2) {
      setError("At least 2 candidates are required")
      return
    }

    if (duration < 1) {
      setError("Duration must be at least 1 minute")
      return
    }

    setIsCreating(true)

    try {
      await createPoll(title.trim(), validCandidates, duration)

      // Reset form
      setTitle("")
      setCandidates(["", ""])
      setDuration(60)
      setSuccess(true)

      // Hide success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000)
    } catch (err: any) {
      setError(err.message || "Failed to create poll")
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="h-5 w-5" />
          Create New Poll
        </CardTitle>
        <CardDescription>Create a new blockchain-based poll for secure voting</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Poll created successfully! It will appear in the list below.
              </AlertDescription>
            </Alert>
          )}

          {/* Poll Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Poll Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter poll title (e.g., 'Best Programming Language')"
              maxLength={100}
            />
          </div>

          {/* Candidates */}
          <div className="space-y-2">
            <Label>Candidates</Label>
            <div className="space-y-2">
              {candidates.map((candidate, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={candidate}
                    onChange={(e) => updateCandidate(index, e.target.value)}
                    placeholder={`Candidate ${index + 1}`}
                    maxLength={50}
                  />
                  {candidates.length > 2 && (
                    <Button type="button" variant="outline" size="icon" onClick={() => removeCandidate(index)}>
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            {candidates.length < 10 && (
              <Button type="button" variant="outline" onClick={addCandidate} className="w-full bg-transparent">
                <Plus className="h-4 w-4 mr-2" />
                Add Candidate
              </Button>
            )}
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <Label htmlFor="duration" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Duration (minutes)
            </Label>
            <Input
              id="duration"
              type="number"
              value={duration}
              onChange={(e) => setDuration(Number.parseInt(e.target.value) || 0)}
              min="1"
              max="10080" // 1 week
              placeholder="60"
            />
            <p className="text-sm text-muted-foreground">How long should the poll remain open for voting?</p>
          </div>

          {/* Submit Button */}
          <Button type="submit" disabled={isCreating} className="w-full" size="lg">
            {isCreating ? "Creating Poll..." : "Create Poll"}
          </Button>

          <div className="text-xs text-muted-foreground text-center">
            <p>Creating a poll requires a small gas fee on the Sepolia network</p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
