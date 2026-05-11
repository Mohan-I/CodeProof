import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi, X } from 'lucide-react';

const OfflineAlert = () => {
  const [isOffline, setIsOffline] = useState(false);
  const [showOnlineBack, setShowOnlineBack] = useState(false);

  useEffect(() => {
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => {
      setIsOffline(false);
      setShowOnlineBack(true);
      // Automatically hide the "Back Online" success message after 3 seconds
      setTimeout(() => setShowOnlineBack(false), 3000);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  if (!isOffline && !showOnlineBack) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
      <div className={`w-full max-w-md border ${isOffline ? 'border-red-500/20' : 'border-emerald-500/20'} bg-zinc-950 p-8 text-center shadow-2xl`}>
        
        {isOffline ? (
          <>
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-red-500/10 p-4 animate-pulse">
                <WifiOff className="h-8 w-8 text-red-500" />
              </div>
            </div>
            <h2 className="text-[12px] font-black uppercase tracking-[0.4em] text-white mb-2">
              Connection Lost
            </h2>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40 mb-8">
              CodeProof Protocol requires an active node connection. Please check your network.
            </p>
            <button 
              disabled 
              className="w-full py-3 bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-[0.3em] text-white/20 cursor-not-allowed"
            >
              Reconnecting to Mainnet...
            </button>
          </>
        ) : (
          <>
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-emerald-500/10 p-4">
                <Wifi className="h-8 w-8 text-emerald-500" />
              </div>
            </div>
            <h2 className="text-[12px] font-black uppercase tracking-[0.4em] text-white mb-2">
              System Restored
            </h2>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-500/60 mb-2">
              Oracle Sync Complete.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default OfflineAlert;