<div align="center">
<img width="1913" height="977" alt="GHBanner" src="./preview.png" />
</div>

# Run and deploy : CodeProff

This contains everything you need to run your app locally.

Download Metamask app : https://metamask.io/download

Or Extension from your prefferred browser : https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en&pli=1

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
4. Don't forget to use `npm install --save-dev @types/react @types/react-dom` | TypeScript needs to know how to handle JSX.

# --------------------------------

5. Run Ganache `npx ganache --port 8545 --chain.chainId 1337 --wallet.defaultBalance 1000`
6. Run Server `npm run server`

<!-- OR YOU CAN -->

1. (Terminal 1 - NEW window) | Open a brand new PowerShell window:
`ganache --port 8545 --chain.chainId 1337 --wallet.defaultBalance 1000`

2. Start Backend (Terminal 2 - NEW window)
`npm run server`

3. Start Frontend (Terminal 3 - NEW window)

# First, check if Vite is installed
`npx vite --version`

# Start the frontend
`npx vite`

# --------------------------------

# Test health endpoint
curl http://localhost:3002/api/health

# Test admin balance
curl http://localhost:3002/api/admin/balance