"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wallet, AlertCircle, CheckCircle } from "lucide-react"
import { useWeb3 } from "@/contexts/Web3Context"

export function WalletConnection() {
  const { account, isConnected, isLoading, connectWallet, error } = useWeb3()

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (isConnected && account) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-2">
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
          <CardTitle className="text-green-700">Wallet Connected</CardTitle>
          <CardDescription>Connected to Sepolia Testnet</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
            <p className="text-sm text-green-800 font-mono">{formatAddress(account)}</p>
          </div>
          <p className="text-sm text-muted-foreground">You can now create polls and vote on existing ones</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center mb-2">
          <Wallet className="h-8 w-8 text-blue-500" />
        </div>
        <CardTitle>Connect Your Wallet</CardTitle>
        <CardDescription>Connect MetaMask to start voting on the blockchain</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Make sure you have:</p>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• MetaMask extension installed</li>
            <li>• Sepolia testnet configured</li>
            <li>• Some test ETH for gas fees</li>
          </ul>
        </div>

        <Button onClick={connectWallet} disabled={isLoading} className="w-full" size="lg">
          {isLoading ? "Connecting..." : "Connect MetaMask"}
        </Button>

        <div className="text-xs text-muted-foreground text-center">
          <p>Need test ETH? Get it from the</p>
          <a
            href="https://sepoliafaucet.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            Sepolia Faucet
          </a>
        </div>
      </CardContent>
    </Card>
  )
}
