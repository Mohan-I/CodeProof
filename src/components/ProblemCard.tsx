import React from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowRight } from 'lucide-react';
import { Problem } from '../types';

interface ProblemCardProps {
  problem: Problem;
  onSelect: (p: Problem) => void;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({ problem, onSelect }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.02 }}
      onClick={() => onSelect(problem)}
      className="group p-8 bg-white/[0.03] border border-white/5 rounded-3xl cursor-pointer hover:border-indigo-500/50 hover:bg-white/[0.05] transition-all relative overflow-hidden"
    >
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex justify-between items-start mb-6">
        <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-indigo-400">
          {problem.difficulty}
        </span>
        <div className="text-white font-mono text-lg font-black group-hover:text-indigo-400 transition-colors">
          {problem.reward} ETH
        </div>
      </div>
      
      <h3 className="text-2xl font-black text-white mb-3 uppercase tracking-tight group-hover:translate-x-1 transition-transform">
        {problem.title}
      </h3>
      <p className="text-white/40 text-sm line-clamp-2 mb-8 font-medium leading-relaxed">
        {problem.description}
      </p>
      
      <div className="flex items-center justify-between pt-6 border-t border-white/5">
        <div className="flex items-center gap-2 text-white/40 text-[10px] font-black uppercase tracking-widest">
          <Award className="w-4 h-4 text-indigo-400" />
          {problem.badge}
        </div>
        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-all">
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
};
