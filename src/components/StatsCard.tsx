// src/components/StatsCard.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Zap, Users } from 'lucide-react';

interface StatsCardProps {
  user: any;
}

export const StatsCard: React.FC<StatsCardProps> = ({ user }) => {
  const stats = [
    { 
      label: "Total Solved", 
      value: user.sbts.length, 
      icon: Award, 
      color: "from-yellow-500/20 to-orange-500/20",
      textColor: "text-yellow-400",
      change: "+12%"
    },
    { 
      label: "Total Earned", 
      value: `${user.sbts.length * 0.8} ETH`, 
      icon: Zap, 
      color: "from-indigo-500/20 to-purple-500/20",
      textColor: "text-indigo-400",
      change: "+5.2 ETH"
    },
    { 
      label: "Global Rank", 
      value: `#${Math.max(1, 100 - user.sbts.length * 5)}`, 
      icon: TrendingUp, 
      color: "from-green-500/20 to-emerald-500/20",
      textColor: "text-green-400",
      change: "Top 5%"
    },
    { 
      label: "XP Points", 
      value: user.sbts.length * 1050, 
      icon: Users, 
      color: "from-blue-500/20 to-cyan-500/20",
      textColor: "text-blue-400",
      change: "+1050 per solve"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className={`relative p-6 rounded-2xl bg-gradient-to-br ${stat.color} border border-white/10 overflow-hidden group hover:scale-105 transition-transform cursor-default`}
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full blur-2xl" />
          <div className="relative z-10 space-y-2">
            <stat.icon className={`w-5 h-5 ${stat.textColor}`} />
            <div>
              <p className="text-2xl font-black tracking-tight">{stat.value}</p>
              <p className="text-[10px] font-black uppercase tracking-wider text-white/30 mt-1">
                {stat.label}
              </p>
            </div>
            <div className="flex items-center gap-1 text-[9px] font-black text-emerald-400">
              <TrendingUp className="w-2.5 h-2.5" />
              {stat.change}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};