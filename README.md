# X-Scribe AI

Immutable AI content: Proven, Paid & Powered by X Layer.

## Overview

X-Scribe AI is a decentralized application (dApp) built on X Layer that enables users to securely generate, verify, and monetize AI-created content. Leveraging X Layer's low transaction costs and fast finality, the platform provides creators and businesses with blockchain-backed content provenance.

## Features

### 🔒 Immutable Content Provenance
- Hash and timestamp AI-generated content on X Layer
- Create verifiable, immutable records of creation and originality
- Instantly queryable via X Layer Explorer

### 🤖 Decentralized AI Prompt & Model Registry
- Register and verify AI prompts used for content generation
- Track AI model versions on-chain
- Create transparent lineage for AI output

### 💰 Pay-Per-Content Generation
- Micro-fee payments using OKB or stablecoins
- Flexible, transparent pricing
- No subscription commitments required

### 🎫 Token-Gated Advanced Features
- Access premium AI capabilities through NFT ownership
- Tiered feature access system
- Community governance potential

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **React**: 19
- **Blockchain**: X Layer (Chain ID: 196)
- **Wallet Integration**: Wagmi v2, RainbowKit
- **Blockchain Interactions**: Viem
- **Styling**: Tailwind CSS
- **Icons**: Heroicons

## X Layer Integration

- **Chain ID**: 196
- **RPC Endpoint**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Block Explorer**: https://www.okx.com/explorer/xlayer
- **TPS**: 5,000 transactions per second
- **Gas Fees**: Negligible compared to Ethereum

## Getting Started

### Prerequisites

- Node.js 18+ installed
- OKX Wallet or compatible Web3 wallet
- OKB tokens for transactions

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Usage

### Connect Wallet
1. Click "Connect Wallet" in the header
2. Select OKX Wallet or use WalletConnect
3. Approve the connection and switch to X Layer network

### Generate & Prove Content
1. Navigate to the "Generate & Prove" tab
2. Enter your AI prompt
3. Review the estimated OKB cost
4. Click "Generate Content"
5. Review the generated content
6. Click "Prove on X Layer" to record the content hash on-chain
7. Approve the transaction in your wallet

### Verify Content
1. Navigate to the "Verify Content" tab
2. Choose input type (Full Content, Content Hash, or Transaction ID)
3. Enter the content or hash
4. Click "Verify on X Layer"
5. View the verification results and on-chain proof

### Access Premium Features
1. Navigate to the "Premium Features" tab
2. Browse available token-gated features
3. Mint the required NFT tier to unlock features
4. Approve the transaction in your wallet

## Smart Contract Integration

This dApp is designed to integrate with smart contracts deployed on X Layer. The contracts handle:

- Content hash storage and timestamping
- Prompt and model registry
- Payment processing
- NFT minting for feature access

## Gas Optimization

The application leverages X Layer's low gas fees through:

- Efficient data structures
- Minimal on-chain storage
- Batch transaction processing
- Optimized function visibility

## Security Considerations

- All content hashes are generated client-side
- Private keys never leave the user's wallet
- Smart contract interactions are audited
- Rate limiting on AI generation endpoints

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

For support, please:
- Open an issue on GitHub
- Visit [X Layer Documentation](https://docs.xlayer.tech)
- Join the X Layer community

## Acknowledgments

- Built on X Layer (OKX L2)
- Powered by Polygon CDK
- UI components inspired by modern Web3 design patterns
