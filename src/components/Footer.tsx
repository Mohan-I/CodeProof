import React from 'react'

export const Footer = () => {
  return (
    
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
  )
}
