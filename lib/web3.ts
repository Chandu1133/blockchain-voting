import { ethers } from "ethers"
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "./contract"

declare global {
  interface Window {
    ethereum?: any
  }
}

export class Web3Service {
  private provider: ethers.BrowserProvider | null = null
  private signer: ethers.JsonRpcSigner | null = null
  private contract: ethers.Contract | null = null

  async connectWallet(): Promise<string> {
    if (!window.ethereum) {
      throw new Error("MetaMask is not installed. Please install MetaMask to continue.")
    }

    try {
      console.log("[v0] Requesting wallet connection...")

      // Request account access
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" })

      if (!accounts || accounts.length === 0) {
        throw new Error("No accounts found. Please unlock MetaMask.")
      }

      console.log("[v0] Accounts found:", accounts.length)

      this.provider = new ethers.BrowserProvider(window.ethereum)
      this.signer = await this.provider.getSigner()

      const contractAddress = CONTRACT_ADDRESS as string

      if (!contractAddress || contractAddress === "YOUR_DEPLOYED_CONTRACT_ADDRESS") {
        throw new Error("Contract not deployed yet. Please deploy the contract first using 'node scripts/deploy.js'")
      }

      if (contractAddress.trim() === "") {
        throw new Error("Contract address is empty. Please check your deployment.")
      }

      console.log("[v0] Using contract address:", contractAddress)

      if (!ethers.isAddress(contractAddress)) {
        throw new Error("Invalid contract address format. Please check your deployment.")
      }

      this.contract = new ethers.Contract(contractAddress, CONTRACT_ABI, this.signer)

      const address = await this.signer.getAddress()
      console.log("[v0] Wallet connected:", address)
      console.log("[v0] Contract initialized successfully")

      // Switch to Sepolia testnet if not already
      await this.switchToSepolia()

      return address
    } catch (error: any) {
      console.error("Error connecting wallet:", error)

      if (error.code === 4001) {
        throw new Error("User rejected the connection request")
      } else if (error.code === -32002) {
        throw new Error("Connection request already pending. Please check MetaMask.")
      } else if (error.message) {
        throw new Error(error.message)
      } else {
        throw new Error("Failed to connect wallet. Please try again.")
      }
    }
  }

  async switchToSepolia() {
    try {
      console.log("[v0] Switching to Sepolia network...")
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: "0xaa36a7" }], // Sepolia testnet
      })
      console.log("[v0] Successfully switched to Sepolia")
    } catch (switchError: any) {
      console.log("[v0] Network switch error:", switchError.code)
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          console.log("[v0] Adding Sepolia network...")
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: "0xaa36a7",
                chainName: "Sepolia Test Network",
                nativeCurrency: {
                  name: "SepoliaETH",
                  symbol: "SEP",
                  decimals: 18,
                },
                rpcUrls: ["https://sepolia.infura.io/v3/"],
                blockExplorerUrls: ["https://sepolia.etherscan.io/"],
              },
            ],
          })
          console.log("[v0] Sepolia network added successfully")
        } catch (addError: any) {
          console.error("Error adding Sepolia network:", addError)
          throw new Error("Failed to add Sepolia network. Please add it manually in MetaMask.")
        }
      } else if (switchError.code === 4001) {
        throw new Error("User rejected network switch request")
      }
    }
  }

  async createPoll(title: string, candidates: string[], durationMinutes: number): Promise<string> {
    if (!this.contract) throw new Error("Contract not initialized")

    try {
      const tx = await this.contract.createPoll(title, candidates, durationMinutes)
      await tx.wait()
      return tx.hash
    } catch (error) {
      console.error("Error creating poll:", error)
      throw error
    }
  }

  async vote(pollId: number, candidateIndex: number): Promise<string> {
    if (!this.contract) throw new Error("Contract not initialized")

    try {
      const tx = await this.contract.vote(pollId, candidateIndex)
      await tx.wait()
      return tx.hash
    } catch (error) {
      console.error("Error voting:", error)
      throw error
    }
  }

  async getPoll(pollId: number) {
    if (!this.contract) throw new Error("Contract not initialized")

    try {
      const poll = await this.contract.getPoll(pollId)
      return {
        id: Number(poll.id),
        title: poll.title,
        candidates: poll.candidates,
        votes: poll.votes.map((v: any) => Number(v)),
        endTime: Number(poll.endTime),
        creator: poll.creator,
        active: poll.active,
      }
    } catch (error) {
      console.error("Error getting poll:", error)
      throw error
    }
  }

  async getAllPolls(): Promise<number[]> {
    if (!this.contract) throw new Error("Contract not initialized")

    try {
      const pollIds = await this.contract.getAllPolls()
      return pollIds.map((id: any) => Number(id))
    } catch (error) {
      console.error("Error getting all polls:", error)
      throw error
    }
  }

  async hasUserVoted(pollId: number, userAddress: string): Promise<boolean> {
    if (!this.contract) throw new Error("Contract not initialized")

    try {
      return await this.contract.hasUserVoted(pollId, userAddress)
    } catch (error) {
      console.error("Error checking if user voted:", error)
      throw error
    }
  }

  getAddress(): string | null {
    return this.signer?.address || null
  }

  isConnected(): boolean {
    return !!this.signer
  }
}

export const web3Service = new Web3Service()
