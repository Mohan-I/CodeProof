// test-ganache.ts - Create this file in your root directory
import { ethers } from 'ethers';

async function testGanache() {
  console.log('🔍 Testing Ganache connection...\n');
  
  try {
    // Try different ports
    const ports = [8545, 8546, 7545];
    
    for (const port of ports) {
      try {
        console.log(`Checking port ${port}...`);
        const provider = new ethers.JsonRpcProvider(`http://127.0.0.1:${port}`);
        
        // Try to get network info with timeout
        const networkPromise = provider.getNetwork();
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Timeout')), 2000)
        );
        
        const network = await Promise.race([networkPromise, timeoutPromise]);
        console.log(`✓ Found Ganache on port ${port}!`);
        console.log(`  Chain ID: ${network.chainId}`);
        
        const blockNumber = await provider.getBlockNumber();
        console.log(`  Block: ${blockNumber}`);
        
        const accounts = await provider.listAccounts();
        console.log(`  Accounts: ${accounts.length}`);
        
        if (accounts[0]) {
          const balance = await provider.getBalance(accounts[0].address);
          console.log(`  First account balance: ${ethers.formatEther(balance)} ETH`);
        }
        
        console.log(`\n✅ Ganache is running on http://127.0.0.1:${port}`);
        return port;
      } catch (error: any) {
        if (!error.message.includes('Timeout')) {
          console.log(`✗ No Ganache on port ${port}`);
        }
      }
    }
    
    console.log('\n❌ No Ganache instance found!');
    console.log('Please start Ganache with:');
    console.log('ganache --port 8545 --chain.chainId 1337 --wallet.defaultBalance 1000\n');
    return null;
    
  } catch (error) {
    console.error('Error:', error);
    return null;
  }
}

testGanache();