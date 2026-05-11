// App.tsx - Clean version
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ethers } from 'ethers';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Instructions } from './pages/Instructions';
import { Challenges } from './pages/Challenges';
import { Solver } from './pages/Solver';
import { Problem, UserState } from './types';
import { cn } from './lib/utils';
import OfflineAlert from './components/OfflineAlert';
import ScrollToTop from './components/ScrollToTop';
import { AdminDashboard } from './pages/admin/AdminDashboard';

declare global {
  interface Window {
    ethereum?: any;
  }
}

export default function App() {
  const [user, setUser] = useState<UserState>({
    address: null,
    connected: false,
    sbts: [],
    balance: "0"
  });
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);

  // Listen for account changes
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts: string[]) => {
        if (accounts.length > 0) {
          setUser(prev => ({ ...prev, address: accounts[0], connected: true }));
        } else {
          setUser(prev => ({ ...prev, address: null, connected: false }));
        }
      });
    }
  }, []);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.send("eth_requestAccounts", []);
        setUser(prev => ({ ...prev, address: accounts[0], connected: true }));
        
        // Get balance
        const balance = await provider.getBalance(accounts[0]);
        setUser(prev => ({ ...prev, balance: ethers.formatEther(balance) }));
      } catch (err) {
        console.error("Connection failed");
      }
    } else {
      alert("Please install MetaMask.");
    }
  };

  const disconnectWallet = () => {
    setUser({
      address: null,
      connected: false,
      sbts: [],
      balance: "0"
    });
  };

  // Faucet handler - get test ETH from admin wallet
  const handleFaucet = async () => {
    if (!user.connected || !user.address) {
      alert('Please connect your wallet first');
      return;
    }
    
    try {
      const response = await fetch('http://localhost:3002/api/faucet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userAddress: user.address })
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert(`✅ ${data.message}\nTransaction: ${data.transactionHash.slice(0, 10)}...`);
        
        // Refresh balance
        if (window.ethereum) {
          const provider = new ethers.BrowserProvider(window.ethereum);
          const balance = await provider.getBalance(user.address);
          setUser(prev => ({ ...prev, balance: ethers.formatEther(balance) }));
        }
      } else {
        alert(`❌ Faucet failed: ${data.error}`);
      }
    } catch (error) {
      console.error('Faucet error:', error);
      alert('Failed to get test ETH. Make sure the backend server is running on port 3002');
    }
  };

  const handleSuccess = (problem: Problem, txHash: string) => {
    setUser(prev => ({
      ...prev,
      sbts: [...prev.sbts, problem.badge]
    }));
  };

  return (
    <Router>
      <OfflineAlert />
      <div className="min-h-screen bg-black text-white selection:bg-indigo-500 selection:text-white font-sans antialiased">
        <Navbar
          user={user}
          onConnect={connectWallet}
          onDisconnect={disconnectWallet}
          onFaucet={handleFaucet}
        />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/instructions" element={<Instructions />} />
            <Route
              path="/challenges"
              element={<Challenges user={user} onSelect={setSelectedProblem} />}
            />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route
              path="/solver/:id"
              element={<Solver user={user} selectedProblem={selectedProblem} onSuccess={handleSuccess} />}
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <footer className="mt-24 py-16 border-t border-white/5 bg-black relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center">
              {/* Supported Networks Section */}
              <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 mb-16">
                {['Ethereum', 'Polygon', 'Base', 'Solana'].map((network) => (
                  <span key={network} className="text-[9px] font-black uppercase tracking-[0.4em] text-white/40 cursor-default hover:text-white/80 transition-colors">
                    {network}
                  </span>
                ))}
              </div>

              {/* Protocol Info */}
              <div className="text-center space-y-6 mb-12">
                <div className="flex items-center justify-center gap-3">
                  <div className="h-[1px] w-8 bg-white/5" />
                  <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.6em]">
                    CodeProof zk-Oracle Protocol v2.8.1
                  </p>
                  <div className="h-[1px] w-8 bg-white/5" />
                </div>
              </div>

              {/* Legal Section */}
              <div className="w-full pt-8 border-t border-white/[0.03] flex flex-col md:flex-row items-center justify-between gap-6">
                <p className="text-white/40 text-[9px] font-medium uppercase tracking-[0.2em]">
                  © 2026 CODEPROOF FOUNDATION. ALL RIGHTS RESERVED.
                </p>

                <div className="flex items-center gap-8">
                  <a href="/terms" className="text-white/40 text-[9px] font-medium uppercase tracking-[0.2em] hover:text-white/80 transition-colors">
                    Terms of Service
                  </a>
                  <a href="/privacy" className="text-white/40 text-[9px] font-medium uppercase tracking-[0.2em] hover:text-white/80 transition-colors">
                    Privacy Policy
                  </a>
                  <a href="/security" className="text-white/40 text-[9px] font-medium uppercase tracking-[0.2em] hover:text-white/80 transition-colors">
                    Security Audit
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
        <ScrollToTop />
      </div>
    </Router>
  );
}