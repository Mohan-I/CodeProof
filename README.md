<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/5b75e414-b104-4e51-8b3b-a1b0736aaf47

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
4. Don't forget to use `npm install --save-dev @types/react @types/react-dom` | TypeScript needs to know how to handle JSX.
5. Run Ganache `npx ganache --port 8545 --chain.chainId 1337 --wallet.defaultBalance 1000`
6. Run Server `npm run server`


# --------------------------------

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