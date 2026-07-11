<div align="center">
  <img width="1913" height="977" alt="CodeProff Banner" src="./preview.png" />
  <h1></> CodeProof <small>v2.1</small></h1>
  <p>A full-stack Web3 application integrated with Gemini AI.</p>
</div>

---

## 📖 Overview
CodeProof is a decentralized application that leverages **Gemini AI** and **Blockchain technology** to provide [insert brief description of what the app actually does, e.g., AI-powered smart contract auditing].

<p>
    <img src="https://img.shields.io/badge/Status-Active-9333ea?style=for-the-badge" alt="Status" />
    <img src="https://img.shields.io/badge/Blockchain-Ethereum-6366f1?style=for-the-badge" alt="Blockchain" />
    <img src="https://img.shields.io/badge/AI-Gemini_Pro-a855f7?style=for-the-badge" alt="AI" />
  </p>

## 🛠 Tech Stack
* **Frontend:** React, Vite, TypeScript
* **Backend:** Node.js
* **Blockchain:** Ganache (Local Ethereum Node), MetaMask
* **AI:** Google Gemini API

---

## ⚙️ Getting Started

### 1. Prerequisites
* **Node.js** (v18+ recommended)
* **MetaMask:** [Download here](https://metamask.io/download)
* **Gemini API Key:** Get your key from [Google AI Studio](https://aistudio.google.com/)

### 2. Environment Setup
Create a `.env.local` file in the root directory and add your API key:
```env
GEMINI_API_KEY=your_actual_key_here
```

## Run and deploy : CodeProof

This contains everything you need to run your app locally.

Download Metamask app : https://metamask.io/download

Or Extension from your prefferred browser : https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en&pli=1

## Server Wallet Setup Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         USER WALLET CREATION FLOW                           │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  1. Admin    │───▶│  2. Admin    │────▶│  3. Backend  │────▶│  4. New     │
│  Opens       │     │  Clicks      │     │  Creates     │     │  Wallet      │
│  Dashboard   │     │  "Register"  │     │  Wallet      │     │  Generated   │
└──────────────┘     └──────────────┘     └──────────────┘     └──────────────┘
                                                                     │
                                                                     ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  8. User     │◀───│  7. Return   │◀────│  6. Save to  │◀───│  5. Wallet   │
│  Can Now     │     │  Private Key │     │  Database    │     │  Info (Key,  │
│  Use Wallet  │     │  to Admin    │     │              │     │  Address)    │
└──────────────┘     └──────────────┘     └──────────────┘     └──────────────┘
```

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   ```npm install```
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   ```npm run dev` (applicable to older version) or `npx vite```
4. Don't forget to use `npm install --save-dev @types/react @types/react-dom` | TypeScript needs to know how to handle JSX.
5. Run Ganache ```npx ganache --port 8545 --chain.chainId 1337 --wallet.defaultBalance 1000```
6. Run Server ```npm run server```

OR YOU CAN

1. (Terminal 1 - NEW window) | Open a brand new PowerShell window:
```ganache --port 8545 --chain.chainId 1337 --wallet.defaultBalance 1000```
2. Start Backend (Terminal 2 - NEW window) | Start the Node.js API:
```npm run server```
3. Start Frontend (Terminal 3 - NEW window) | Launch the user interface:
```
# First, check if Vite is installed
`npx vite --version`
# Start the frontend
`npx vite`
```

## --------------------------------

🔍 Development & Testing
Health Checks
Verify your local services are running correctly:

### Test health endpoint
curl http://localhost:3002/api/health

### Test admin balance
curl http://localhost:3002/api/admin/balance

---

## Complete User Journey Visualization

```

┌────────────────────────────────────────────────────────────────────────────────┐
│                           USER WALLET JOURNEY                                  │
└────────────────────────────────────────────────────────────────────────────────┘

┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ 1. Admin    │    │ 2. Admin    │    │ 3. Backend  │    │ 4. Wallet   │
│ Registers   │──▶│ Fills Form  │───▶│ Creates     │──▶│ Generated   │
│ User        │    │             │    │ Wallet      │    │             │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                                                                  │
                                                                  ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ 8. User     │    │ 7. User     │    │ 6. Admin    │    │ 5. Wallet   │
│ Earns ETH   │◀──│ Submits     │◀───│ Shares      │◀──│ Info Saved  │
│ Rewards     │    │ Solution    │    │ Wallet Info │    │ in Database │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       │
       ▼
┌─────────────┐
│ 9. User     │
│ Can Track   │
│ Balance &   │
│ Transactions│
└─────────────┘

```
Common Fixes

MetaMask: Ensure your MetaMask is connected to Localhost 8545 with Chain ID 1337.
Vite Errors: If npx vite fails, ensure your Node version is up to date and dependencies are fully installed.

🛠️ Troubleshooting & Support

[!TIP] MetaMask Connection: Always ensure your wallet is set to the Localhost 8545 network with Chain ID 1337. 
If transactions fail, try "Resetting" your account in MetaMask Advanced Settings.

Vite Errors: If the frontend fails to start, verify your TypeScript types: npm install @types/node --save-dev.API Issues: Ensure your GEMINI_API_KEY is active and has sufficient quota.
