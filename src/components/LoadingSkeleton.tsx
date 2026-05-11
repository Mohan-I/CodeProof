// src/components/LoadingSkeleton.tsx
import React from 'react';
import { motion } from 'framer-motion';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.05 }}
          className="relative overflow-hidden"
        >
          <div className="h-[320px] bg-gradient-to-br from-white/[0.02] to-white/[0.01] border border-white/5 rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <div className="w-20 h-6 bg-white/5 rounded-full animate-pulse" />
                <div className="w-32 h-7 bg-white/5 rounded-lg animate-pulse" />
              </div>
              <div className="w-16 h-8 bg-white/5 rounded-xl animate-pulse" />
            </div>
            <div className="space-y-2">
              <div className="w-full h-4 bg-white/5 rounded animate-pulse" />
              <div className="w-3/4 h-4 bg-white/5 rounded animate-pulse" />
              <div className="w-1/2 h-4 bg-white/5 rounded animate-pulse" />
            </div>
            <div className="flex justify-between items-center pt-4">
              <div className="flex gap-3">
                <div className="w-16 h-4 bg-white/5 rounded animate-pulse" />
                <div className="w-16 h-4 bg-white/5 rounded animate-pulse" />
              </div>
              <div className="w-28 h-8 bg-white/5 rounded-xl animate-pulse" />
            </div>
          </div>
          {/* Shimmer Effect */}
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </motion.div>
      ))}
    </div>
  );
};