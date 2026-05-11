// server.ts - Complete working version
import express from 'express';
import cors from 'cors';
import { ethers } from 'ethers';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));
app.use(express.json());

const ADMIN_PRIVATE_KEY = process.env.ADMIN_PRIVATE_KEY || '';
const RPC_URL = process.env.RPC_URL || 'http://127.0.0.1:8545';

console.log('\n🔧 Configuration:');
console.log(`   PORT: ${PORT}`);
console.log(`   RPC_URL: ${RPC_URL}`);
console.log(`   ADMIN_PRIVATE_KEY: ${ADMIN_PRIVATE_KEY ? '✅ Set' : '❌ Not set'}\n`);

let provider: ethers.JsonRpcProvider;
let adminWallet: ethers.Wallet | null = null;
let isInitialized = false;

// Helper function to parse reward amount safely
const parseRewardAmount = (reward: any): string => {
  if (!reward) return '0';
  if (typeof reward === 'number') return reward.toString();
  if (typeof reward === 'string') {
    // Extract just the number part (remove "ETH", spaces, etc.)
    const match = reward.match(/^(\d+(?:\.\d+)?)/);
    if (match) return match[1];
    return reward;
  }
  return '0';
};

// Initialize connection
const init = async () => {
  try {
    console.log(`Connecting to ${RPC_URL}...`);
    provider = new ethers.JsonRpcProvider(RPC_URL);
    
    const network = await provider.getNetwork();
    console.log(`✅ Connected! Chain ID: ${network.chainId}`);
    
    if (!ADMIN_PRIVATE_KEY || ADMIN_PRIVATE_KEY === '0x0102b6d406b___81f22d8d9cf6') {
      console.log('⚠️ No valid admin key - running in simulation mode');
      return;
    }
    
    adminWallet = new ethers.Wallet(ADMIN_PRIVATE_KEY, provider);
    const balance = await provider.getBalance(adminWallet.address);
    
    console.log(`✅ Admin address: ${adminWallet.address}`);
    console.log(`✅ Admin balance: ${ethers.formatEther(balance)} ETH`);
    
    if (balance > 0n) {
      isInitialized = true;
      console.log('✅ Ready to send rewards!\n');
    } else {
      console.log('⚠️ Admin wallet has 0 ETH - rewards will be simulated\n');
    }
    
  } catch (error: any) {
    console.error('❌ Connection failed:', error.message);
    console.log('\n💡 Make sure Ganache is running:');
    console.log('   ganache --port 8545 --chain.chainId 1337\n');
  }
};

// Store claims
const claims = new Map<string, Set<string>>();

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    blockchain: isInitialized ? 'ready' : 'simulation',
    adminConfigured: !!adminWallet,
    port: PORT
  });
});

// Admin balance endpoint
app.get('/api/admin/balance', async (req, res) => {
  if (!adminWallet) {
    return res.json({ configured: false, balance: '0', address: null });
  }
  try {
    const balance = await provider.getBalance(adminWallet.address);
    res.json({
      configured: true,
      address: adminWallet.address,
      balance: ethers.formatEther(balance),
      network: Number((await provider.getNetwork()).chainId)
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Faucet endpoint - give test ETH to users
app.post('/api/faucet', async (req, res) => {
  const { userAddress } = req.body;
  
  console.log(`\n💰 Faucet request received:`);
  console.log(`   User: ${userAddress}`);
  
  try {
    if (!userAddress || !ethers.isAddress(userAddress)) {
      return res.status(400).json({ success: false, error: 'Invalid wallet address' });
    }
    
    if (!adminWallet || !isInitialized) {
      return res.status(400).json({ 
        success: false, 
        error: 'Faucet not available - Admin wallet not configured' 
      });
    }
    
    const faucetAmount = '0.1';
    const amountWei = ethers.parseEther(faucetAmount);
    const adminBalance = await provider.getBalance(adminWallet.address);
    
    console.log(`   Admin balance: ${ethers.formatEther(adminBalance)} ETH`);
    console.log(`   Sending: ${faucetAmount} ETH`);
    
    if (adminBalance < amountWei) {
      return res.status(400).json({ 
        success: false, 
        error: `Insufficient faucet balance. Have ${ethers.formatEther(adminBalance)} ETH` 
      });
    }
    
    const tx = await adminWallet.sendTransaction({
      to: userAddress,
      value: amountWei,
      gasLimit: 21000n
    });
    
    await tx.wait(1);
    
    console.log(`   ✅ Sent! Tx: ${tx.hash}`);
    
    res.json({
      success: true,
      transactionHash: tx.hash,
      amount: faucetAmount,
      message: `Received ${faucetAmount} test ETH!`
    });
    
  } catch (error: any) {
    console.error(`   ❌ Failed:`, error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Submit solution endpoint
app.post('/api/submit-solution', async (req, res) => {
  const { problemId, problemTitle, reward, userAddress, testResults, code, language } = req.body;
  
  // Parse the reward amount safely
  const rewardValue = parseRewardAmount(reward);
  
  console.log(`\n📝 New submission received:`);
  console.log(`   Problem: ${problemTitle}`);
  console.log(`   User: ${userAddress}`);
  console.log(`   Original reward: "${reward}"`);
  console.log(`   Parsed reward: ${rewardValue} ETH`);
  console.log(`   Language: ${language}`);

  try {
    // Validate user address
    if (!userAddress || !ethers.isAddress(userAddress)) {
      return res.status(400).json({ success: false, error: 'Invalid wallet address' });
    }
    
    // Check for duplicate claims
    const claimKey = `${userAddress}-${problemId}`;
    if (claims.has(claimKey)) {
      return res.status(400).json({ success: false, error: 'Reward already claimed for this problem' });
    }
    
    // Verify tests passed
    const allTestsPassed = testResults && testResults.length > 0 && testResults.every((t: any) => t.passed);
    if (!allTestsPassed) {
      return res.status(400).json({ success: false, error: 'Solution does not pass all test cases' });
    }
    
    let transactionHash = '';
    let rewardSent = false;
    
    // Send reward if admin wallet is configured and has balance
    if (adminWallet && isInitialized) {
      try {
        const amountWei = ethers.parseEther(rewardValue);
        const adminBalance = await provider.getBalance(adminWallet.address);
        
        console.log(`   Admin balance: ${ethers.formatEther(adminBalance)} ETH`);
        console.log(`   Sending: ${ethers.formatEther(amountWei)} ETH`);
        
        if (adminBalance < amountWei) {
          return res.status(400).json({ 
            success: false, 
            error: `Insufficient balance. Need ${rewardValue} ETH, have ${ethers.formatEther(adminBalance)} ETH` 
          });
        }
        
        // Send the transaction
        const tx = await adminWallet.sendTransaction({
          to: userAddress,
          value: amountWei,
          gasLimit: 21000n
        });
        
        console.log(`   Transaction sent: ${tx.hash}`);
        
        // Wait for confirmation
        const receipt = await tx.wait(1);
        transactionHash = receipt?.hash || tx.hash;
        
        console.log(`   ✅ Confirmed in block ${receipt?.blockNumber}`);
        rewardSent = true;
        
      } catch (txError: any) {
        console.error(`   ❌ Transaction failed:`, txError.message);
        return res.status(500).json({ 
          success: false, 
          error: `Transaction failed: ${txError.message}` 
        });
      }
    } else {
      // Simulation mode
      transactionHash = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      rewardSent = true;
      console.log(`   🧪 Simulation mode - reward recorded`);
    }
    
    // Mark as claimed
    if (rewardSent) {
      if (!claims.has(userAddress)) {
        claims.set(userAddress, new Set());
      }
      claims.get(userAddress)!.add(problemId);
      console.log(`   ✅ Reward recorded successfully!\n`);
    }
    
    res.json({
      success: true,
      transactionHash: transactionHash,
      message: isInitialized 
        ? `✅ Successfully sent ${rewardValue} ETH to your wallet!` 
        : `✅ Solution verified! (Simulation mode - no actual ETH transferred)`
    });
    
  } catch (error: any) {
    console.error('❌ Error:', error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get user's claimed rewards
app.post('/api/user-claims', async (req, res) => {
  const { userAddress } = req.body;
  const userClaims = claims.get(userAddress) || new Set();
  res.json({ claimed: Array.from(userClaims) });
});

// Test send endpoint (for debugging)
app.post('/api/test-send', async (req, res) => {
  const { toAddress, amount } = req.body;
  
  if (!adminWallet || !isInitialized) {
    return res.status(400).json({ success: false, error: 'Admin wallet not configured' });
  }
  
  try {
    const amountWei = ethers.parseEther(amount);
    const tx = await adminWallet.sendTransaction({
      to: toAddress,
      value: amountWei,
      gasLimit: 21000n
    });
    
    await tx.wait(1);
    res.json({ success: true, txHash: tx.hash });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start server
const startServer = async () => {
  await init();
  
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n🚀 Server: http://localhost:${PORT}`);
    console.log(`   Health: http://localhost:${PORT}/api/health`);
    console.log(`   Balance: http://localhost:${PORT}/api/admin/balance`);
    console.log(`   Faucet: POST http://localhost:${PORT}/api/faucet`);
    console.log(`   Submit: POST http://localhost:${PORT}/api/submit-solution\n`);
  });
};

startServer();