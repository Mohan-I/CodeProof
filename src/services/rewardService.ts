// src/services/rewardService.ts
import { ethers } from 'ethers';

interface RewardConfig {
  rpcUrl: string;
  privateKey: string;
  chainId: number;
}

class RewardService {
  private provider: ethers.Provider | null = null;
  private wallet: ethers.Wallet | null = null;
  private config: RewardConfig | null = null;

  async initialize(config: RewardConfig) {
    this.config = config;
    this.provider = new ethers.JsonRpcProvider(config.rpcUrl);
    this.wallet = new ethers.Wallet(config.privateKey, this.provider);
    
    // Check balance
    const balance = await this.provider.getBalance(this.wallet.address);
    console.log(`Admin wallet balance: ${ethers.formatEther(balance)} ETH`);
    
    return balance;
  }

  async sendReward(toAddress: string, amountETH: string): Promise<{ success: boolean; txHash: string; error?: string }> {
    if (!this.wallet || !this.provider) {
      return { 
        success: false, 
        txHash: '', 
        error: 'Reward service not initialized. Please configure admin wallet.' 
      };
    }

    try {
      // Validate address
      if (!ethers.isAddress(toAddress)) {
        return { success: false, txHash: '', error: 'Invalid recipient address' };
      }

      // Convert ETH to Wei
      const amountWei = ethers.parseEther(amountETH);

      // Check admin balance
      const balance = await this.provider.getBalance(this.wallet.address);
      if (balance < amountWei) {
        return { 
          success: false, 
          txHash: '', 
          error: `Insufficient balance. Admin has ${ethers.formatEther(balance)} ETH but needs ${amountETH} ETH` 
        };
      }

      // Send transaction
      const tx = await this.wallet.sendTransaction({
        to: toAddress,
        value: amountWei,
        gasLimit: 21000, // Standard ETH transfer
        gasPrice: await this.provider.getFeeData().then(data => data.gasPrice)
      });

      // Wait for confirmation
      const receipt = await tx.wait(1); // Wait for 1 confirmation
      
      return {
        success: true,
        txHash: receipt?.hash || tx.hash
      };
    } catch (error: any) {
      console.error('Error sending reward:', error);
      return {
        success: false,
        txHash: '',
        error: error.message || 'Transaction failed'
      };
    }
  }

  async getBalance(address?: string): Promise<string> {
    if (!this.provider) return '0';
    const targetAddress = address || this.wallet?.address;
    if (!targetAddress) return '0';
    const balance = await this.provider.getBalance(targetAddress);
    return ethers.formatEther(balance);
  }

  isInitialized(): boolean {
    return this.wallet !== null && this.provider !== null;
  }
}

export const rewardService = new RewardService();