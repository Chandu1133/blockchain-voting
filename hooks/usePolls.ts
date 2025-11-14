"use client"

import { useState, useEffect, useCallback } from "react"
import { web3Service } from "@/lib/web3"
import { useWeb3 } from "@/contexts/Web3Context"

export interface Poll {
  id: number
  title: string
  candidates: string[]
  votes: number[]
  endTime: number
  creator: string
  active: boolean
  hasEnded: boolean
  userHasVoted: boolean
}

export function usePolls() {
  const [polls, setPolls] = useState<Poll[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { account, isConnected } = useWeb3()

  const fetchPolls = useCallback(async () => {
    if (!isConnected || !account) return

    setLoading(true)
    setError(null)

    try {
      const pollIds = await web3Service.getAllPolls()
      const pollsData = await Promise.all(
        pollIds.map(async (id) => {
          const poll = await web3Service.getPoll(id)
          const userHasVoted = await web3Service.hasUserVoted(id, account)
          const hasEnded = Date.now() / 1000 > poll.endTime

          return {
            ...poll,
            hasEnded,
            userHasVoted,
          }
        }),
      )

      setPolls(pollsData)
    } catch (err: any) {
      setError(err.message || "Failed to fetch polls")
      console.error("Error fetching polls:", err)
    } finally {
      setLoading(false)
    }
  }, [isConnected, account])

  const createPoll = async (title: string, candidates: string[], durationMinutes: number) => {
    if (!isConnected) throw new Error("Wallet not connected")

    try {
      await web3Service.createPoll(title, candidates, durationMinutes)
      // Refresh polls after creation
      await fetchPolls()
    } catch (error) {
      console.error("Error creating poll:", error)
      throw error
    }
  }

  const vote = async (pollId: number, candidateIndex: number) => {
    if (!isConnected) throw new Error("Wallet not connected")

    try {
      await web3Service.vote(pollId, candidateIndex)
      // Refresh polls after voting
      await fetchPolls()
    } catch (error) {
      console.error("Error voting:", error)
      throw error
    }
  }

  useEffect(() => {
    if (isConnected && account) {
      fetchPolls()

      const interval = setInterval(fetchPolls, 30000) // Refresh every 30 seconds

      return () => clearInterval(interval)
    }
  }, [isConnected, account, fetchPolls])

  return {
    polls,
    loading,
    error,
    createPoll,
    vote,
    refetch: fetchPolls,
  }
}
