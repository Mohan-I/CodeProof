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
import { Footer } from './components/Footer';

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
        <Footer />
        <ScrollToTop />
      </div>
    </Router>
  );
}