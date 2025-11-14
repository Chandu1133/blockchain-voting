# Blockchain Voting System

A decentralized voting application built with Next.js, Solidity, and Ethereum blockchain technology.

## Features

- **Secure Voting**: All votes are stored on the Ethereum blockchain, making them immutable and tamper-proof
- **MetaMask Integration**: Connect your wallet to participate in voting
- **Real-time Results**: Live vote counts and percentages with auto-refresh
- **Poll Creation**: Create custom polls with multiple candidates and time limits
- **One Vote Per Wallet**: Smart contract ensures each wallet can only vote once per poll
- **Transparent**: All transactions are publicly verifiable on the blockchain

## Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Blockchain**: Solidity, Ethers.js
- **Network**: Sepolia Ethereum Testnet
- **Wallet**: MetaMask integration

## Prerequisites

Before running this application, make sure you have:

1. **Node.js** (v18 or higher)
2. **MetaMask** browser extension installed
3. **Test ETH** on Sepolia testnet (get from [Sepolia Faucet](https://sepoliafaucet.com/))
4. **RPC Provider** account (Infura, Alchemy, etc.)

## Installation & Setup

### 1. Download and Extract

Download the ZIP file and extract it to your desired location.

### 2. Install Dependencies

\`\`\`bash
cd blockchain-voting-system
npm install
\`\`\`

### 3. Environment Setup

Copy the example environment file:

\`\`\`bash
cp .env.local.example .env.local
\`\`\`

Edit `.env.local` and add your values:

\`\`\`env
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID
PRIVATE_KEY=your_private_key_here
\`\`\`

**Getting RPC URL:**
1. Go to [Infura](https://infura.io/) or [Alchemy](https://alchemy.com/)
2. Create a free account
3. Create a new project
4. Copy the Sepolia testnet RPC URL

**Getting Private Key:**
1. Open MetaMask
2. Click on account menu → Account Details → Export Private Key
3. Enter your password and copy the private key
⚠️ **Never share your private key or commit it to version control!**

### 4. Deploy Smart Contract

The smart contract needs to be deployed to Sepolia testnet:

**Option A: Using Remix IDE (Recommended for beginners)**

1. Go to [Remix IDE](https://remix.ethereum.org/)
2. Create a new file `VotingSystem.sol`
3. Copy the contract code from `contracts/VotingSystem.sol`
4. Compile the contract (Solidity 0.8.19+)
5. Connect MetaMask to Sepolia testnet
6. Deploy the contract
7. Copy the deployed contract address
8. Update `lib/contract.ts` with the new address

**Option B: Using the deployment script**

\`\`\`bash
node scripts/deploy.js
\`\`\`

### 5. Run the Application

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Connect MetaMask

1. Make sure MetaMask is connected to Sepolia testnet
2. Click "Connect MetaMask" in the application
3. Approve the connection request

## Usage

### Creating a Poll

1. Connect your MetaMask wallet
2. Fill in the poll title
3. Add at least 2 candidates
4. Set the duration in minutes
5. Click "Create Poll" and confirm the transaction

### Voting

1. Browse available polls
2. Select your preferred candidate
3. Click "Cast Vote" and confirm the transaction
4. Your vote is permanently recorded on the blockchain

### Viewing Results

- Results are displayed in real-time with vote counts and percentages
- The system auto-refreshes every 30 seconds
- All votes are transparent and verifiable on the blockchain

## Project Structure

\`\`\`
blockchain-voting-system/
├── app/                    # Next.js app directory
├── components/            # React components
├── contracts/             # Solidity smart contracts
├── contexts/              # React contexts
├── hooks/                 # Custom React hooks
├── lib/                   # Utility libraries
├── scripts/               # Deployment scripts
└── README.md
\`\`\`

## Gas Fees

All blockchain interactions require gas fees:
- **Creating a poll**: ~0.001-0.003 ETH
- **Voting**: ~0.0005-0.002 ETH

Get test ETH from [Sepolia Faucet](https://sepoliafaucet.com/)

## Troubleshooting

### Common Issues

1. **"Contract not deployed"**: Make sure you've deployed the smart contract and updated the address in `lib/contract.ts`

2. **"Insufficient funds"**: Get test ETH from the Sepolia faucet

3. **"Wrong network"**: Switch MetaMask to Sepolia testnet

4. **"Transaction failed"**: Check if you have enough gas and the contract is deployed correctly

### Network Configuration

If MetaMask doesn't have Sepolia configured:

- **Network Name**: Sepolia Test Network
- **RPC URL**: https://sepolia.infura.io/v3/YOUR_PROJECT_ID
- **Chain ID**: 11155111
- **Currency Symbol**: SEP
- **Block Explorer**: https://sepolia.etherscan.io/

## Security Notes

- This is a testnet application for educational purposes
- Never use mainnet private keys in development
- Always verify contract addresses before interacting
- Keep your private keys secure and never share them

## Support

If you encounter any issues:
1. Check the browser console for error messages
2. Verify your MetaMask connection and network
3. Ensure you have sufficient test ETH
4. Check that the smart contract is properly deployed

## License

This project is for educational purposes. Use at your own risk.
