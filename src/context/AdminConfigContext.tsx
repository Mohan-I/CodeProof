// src/context/AdminConfigContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { rewardService } from '../services/rewardService';

interface AdminConfig {
  rpcUrl: string;
  privateKey: string;
  chainId: number;
  isInitialized: boolean;
  balance: string;
}

interface AdminConfigContextType {
  config: AdminConfig | null;
  setConfig: (config: Omit<AdminConfig, 'isInitialized' | 'balance'>) => Promise<void>;
  isReady: boolean;
  refreshBalance: () => Promise<void>;
}

const AdminConfigContext = createContext<AdminConfigContextType | undefined>(undefined);

export const useAdminConfig = () => {
  const context = useContext(AdminConfigContext);
  if (!context) {
    throw new Error('useAdminConfig must be used within AdminConfigProvider');
  }
  return context;
};

export const AdminConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfigState] = useState<AdminConfig | null>(null);
  const [isReady, setIsReady] = useState(false);

  const loadSavedConfig = async () => {
    const saved = localStorage.getItem('admin_reward_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        await setConfig(parsed);
      } catch (error) {
        console.error('Error loading saved config:', error);
      }
    }
    setIsReady(true);
  };

  useEffect(() => {
    loadSavedConfig();
  }, []);

  const setConfig = async (newConfig: Omit<AdminConfig, 'isInitialized' | 'balance'>) => {
    try {
      await rewardService.initialize({
        rpcUrl: newConfig.rpcUrl,
        privateKey: newConfig.privateKey,
        chainId: newConfig.chainId
      });
      
      const balance = await rewardService.getBalance();
      
      const fullConfig: AdminConfig = {
        ...newConfig,
        isInitialized: true,
        balance
      };
      
      setConfigState(fullConfig);
      localStorage.setItem('admin_reward_config', JSON.stringify(newConfig));
    } catch (error: any) {
      console.error('Failed to initialize reward service:', error);
      throw new Error(`Failed to connect: ${error.message}`);
    }
  };

  const refreshBalance = async () => {
    if (config) {
      const balance = await rewardService.getBalance();
      setConfigState({ ...config, balance });
    }
  };

  return (
    <AdminConfigContext.Provider value={{ config, setConfig, isReady, refreshBalance }}>
      {children}
    </AdminConfigContext.Provider>
  );
};