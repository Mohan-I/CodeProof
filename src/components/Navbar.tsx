import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Code2, Flame, Wallet, LogOut, Layout, BookOpen, ShieldCheck } from 'lucide-react';
import { UserState } from '../types';
import { cn } from '../lib/utils';

interface NavbarProps {
  user: UserState;
  onConnect: () => void;
  onDisconnect: () => void;
  onFaucet: () => void;
}

export const Navbar = ({ user, onConnect, onDisconnect, onFaucet }: NavbarProps) => {
  const [status, setStatus] = useState<{ balance: string; connected: boolean } | null>(null);
  const location = useLocation();

  useEffect(() => {
    const fetchStatus = () => {
      fetch('/api/status')
        .then(res => res.json())
        .then(data => setStatus(data))
        .catch(() => {});
    };
    fetchStatus();
    const inv = setInterval(fetchStatus, 30000);
    return () => clearInterval(inv);
  }, []);

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
    <Link 
      to={to} 
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-lg transition-all text-xs font-bold uppercase tracking-widest",
        location.pathname === to ? "bg-white/10 text-white" : "text-white/40 hover:text-white"
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      {label}
    </Link>
  );

  return (
    <nav className="border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Code2 className="text-black w-5 h-5" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white">
              CODEPROOF
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            <NavItem to="/" icon={Layout} label="Home" />
            <NavItem to="/challenges" icon={ShieldCheck} label="Bounties" />
            <NavItem to="/instructions" icon={BookOpen} label="Guide" />
          </div>
        </div>

        <div className="flex items-center gap-4">
          {status && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg">
              <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", status.connected ? "bg-green-500" : "bg-red-500")} />
              <span className="text-[10px] font-black uppercase tracking-widest text-white/40">
                L2 Oracle: {status.balance}
              </span>
            </div>
          )}
          
          {user.connected ? (
            <div className="flex items-center gap-2">
               <button 
                onClick={onFaucet}
                title="Get Test ETH from Oracle"
                className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center gap-2 transition-all group"
              >
                <Flame className="w-3.5 h-3.5 text-orange-400 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/80">Faucet</span>
              </button>
              
              <div className="flex items-center bg-white rounded-lg overflow-hidden">
                <div className="px-3 py-2 text-black flex items-center gap-2 border-r border-black/5">
                  <span className="text-[10px] font-mono font-black">
                    {user.address?.slice(0, 6)}...{user.address?.slice(-4)}
                  </span>
                </div>
                <button 
                  onClick={onDisconnect}
                  title="Disconnect Wallet"
                  className="px-3 py-2 hover:bg-red-50 text-black/40 hover:text-red-500 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <button 
              onClick={onConnect}
              className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-white/90 transition-all active:scale-95 shadow-xl shadow-white/5"
            >
              <Wallet className="w-4 h-4" />
              Connect Wallet
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
