"use client"

import { WalletConnection } from "@/components/WalletConnection"
import { CreatePoll } from "@/components/CreatePoll"
import { PollList } from "@/components/PollList"
import { useWeb3 } from "@/contexts/Web3Context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Vote, Users, Shield } from "lucide-react"

export default function HomePage() {
  const { isConnected } = useWeb3()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Blockchain Voting System</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Secure, transparent, and decentralized voting powered by Ethereum blockchain
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="text-center">
              <Shield className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <CardTitle className="text-lg">Secure</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Votes are stored on the blockchain, making them immutable and tamper-proof
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Vote className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <CardTitle className="text-lg">Transparent</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                All votes are publicly verifiable while maintaining voter privacy
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Users className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <CardTitle className="text-lg">Decentralized</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                No central authority controls the voting process
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="flex flex-col items-center space-y-8">
          {!isConnected ? (
            <WalletConnection />
          ) : (
            <div className="w-full max-w-4xl space-y-8">
              <CreatePoll />
              <PollList />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
