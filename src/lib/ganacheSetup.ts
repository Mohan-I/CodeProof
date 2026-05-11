// src/lib/ganacheSetup.ts
export const GANACHE_SETUP_GUIDE = `
# 🚀 Setting Up Ganache for Local Testing

## Step 1: Install Ganache
Download from: https://trufflesuite.com/ganache/
Or use CLI: npm install -g ganache

## Step 2: Start Ganache
### GUI Version:
- Open Ganache
- Click "New Workspace" -> "Quickstart Ethereum"
- Keep default port 8545

### CLI Version:
\`\`\`bash
ganache --port 8545 --chain.chainId 1337 --wallet.totalAccounts 10 --wallet.defaultBalance 1000
\`\`\`

## Step 3: Get Admin Private Key
- In Ganache, click on the key icon next to the first account
- Copy the private key (starts with 0x)
- Example: 0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d

## Step 4: Configure .env file
Create .env in your project root:
\`\`\`env
ADMIN_PRIVATE_KEY=0xyour_copied_private_key
RPC_URL=http://127.0.0.1:8545
PORT=3002
\`\`\`

## Step 5: Import Account to Wallet
Connect your MetaMask or any Web3 wallet:
- Network: Localhost 8545
- Chain ID: 1337
- Import account using private key from Ganache (any account)

## Step 6: Run the Platform
\`\`\`bash
# Terminal 1 - Start backend server
npm run server

# Terminal 2 - Start frontend
npm run dev

# Or run both simultaneously
npm run dev:all
\`\`\`

## Testing the Flow:
1. Connect your wallet (use imported Ganache account)
2. Solve a problem and pass all tests
3. Click "Submit & Earn"
4. Check transaction on Ganache
5. Verify balance increased in your wallet

## Troubleshooting:

### "Insufficient admin balance"
- Make sure admin account has ETH in Ganache
- Default Ganache accounts start with 1000 ETH

### "Transaction failed"
- Check if Ganache is running on port 8545
- Verify private key is correct
- Ensure network settings match

### "Connect your wallet"
- Install MetaMask
- Add Localhost 8545 network
- Import account using private key
`;