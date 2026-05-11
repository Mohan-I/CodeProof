// src/pages/Challenges.tsx
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Wand2, ShieldCheck, Award, Zap, Code2, Crown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Problem, UserState } from '../types';
import { ProblemCard } from '../components/ProblemCard';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { FilterBar } from '../components/FilterBar';
import { StatsCard } from '../components/StatsCard';
import { DEFAULT_PROBLEMS, getProblemsByDifficulty } from '../data/defaultProblems';
import { generateAIProblem } from '../lib/gemini';
import { cn } from '../lib/utils';

interface ChallengesProps {
  user: UserState;
  onSelect: (p: Problem) => void;
}

export const Challenges = ({ user, onSelect }: ChallengesProps) => {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState<"Easy" | "Medium" | "Hard" | null>(null);
  const [search, setSearch] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>("popular");
  const navigate = useNavigate();

  // Load problems from API or use defaults
  const loadProblems = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/problems');
      if (response.ok) {
        const data = await response.json();
        if (data && data.length > 0) {
          setProblems(data);
          setLoading(false);
          return;
        }
      }
      // Fallback to default problems
      setProblems(DEFAULT_PROBLEMS);
    } catch (error) {
      console.error("Error loading problems, using defaults:", error);
      setProblems(DEFAULT_PROBLEMS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProblems();
  }, []);

  const handleGenerateAI = async (diff: "Easy" | "Medium" | "Hard") => {
    setGenerating(diff);
    try {
      const problem = await generateAIProblem(diff);
      await fetch('/api/register-ai-problem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problem })
      });

      onSelect(problem);
      navigate(`/solver/${problem.id}`);
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(null);
    }
  };

  // Filter and sort problems
  const filteredProblems = useMemo(() => {
    let filtered = [...problems];

    // Apply search filter
    if (search) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.difficulty.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Apply difficulty filter
    if (selectedDifficulty) {
      filtered = filtered.filter(p =>
        p.difficulty.toLowerCase() === selectedDifficulty.toLowerCase()
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'reward':
        filtered.sort((a, b) => {
          const rewardA = parseFloat(a.reward) || 0;
          const rewardB = parseFloat(b.reward) || 0;
          return rewardB - rewardA;
        });
        break;
      case 'difficulty':
        const difficultyOrder = { 'Easy': 1, 'Medium': 2, 'Hard': 3, 'Advanced': 4, 'Expert': 5 };
        filtered.sort((a, b) => (difficultyOrder[a.difficulty] || 0) - (difficultyOrder[b.difficulty] || 0));
        break;
      case 'popular':
      default:
        // Keep original order or add popularity logic
        break;
    }

    return filtered;
  }, [problems, search, selectedDifficulty, sortBy]);

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-indigo-400">
              <Zap className="w-5 h-5 fill-current" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Live Bounties • {filteredProblems.length} Challenges</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-black tracking-tighter leading-[0.9] uppercase">
              Code <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Arena</span>
            </h1>
            <p className="text-white/40 max-w-xl font-medium text-lg leading-relaxed">
              Prove your skills, earn crypto rewards, and climb the leaderboard.
              Every solution is verified by our zk-Oracle for instant payouts.
            </p>
          </div>

          <StatsCard user={user} />
        </div>

        {/* AI Challenge Generator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative p-8 md:p-10 bg-gradient-to-r from-indigo-600/20 via-purple-600/10 to-pink-600/20 border border-indigo-500/30 rounded-3xl overflow-hidden group"
        >
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-[100px] animate-pulse delay-1000" />

          <div className="relative z-10 space-y-6">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  <h2 className="text-2xl md:text-3xl font-black tracking-tight uppercase">
                    AI Challenge Forge
                  </h2>
                </div>
                <p className="text-white/60 font-medium max-w-xl text-sm">
                  Generate unique, AI-crafted challenges tailored to your skill level.
                  Powered by Gemini AI for endless practice.
                </p>
              </div>
              <div className="group relative flex items-center justify-center px-4 py-1.5 min-w-[100px] 
                bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-indigo-500/10 
                rounded-full border border-indigo-500/40 
                shadow-[0_0_20px_-5px_rgba(99,102,241,0.2)] 
                overflow-hidden transition-all duration-500 hover:border-purple-400/60">

                {/* The "Shimmer" Animation Overlay */}
                <div className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/[0.07] to-transparent 
                  -translate-x-full group-hover:animate-shimmer" />

                {/* Content Container (Perfectly Centered) */}
                <div className="relative z-10 flex items-center justify-center gap-1.5">
                  {/* Micro-icon for 'Beta' (Sparkle or Pulse) */}
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)] animate-pulse" />

                  <span className="text-[10px] font-black uppercase tracking-[0.12em] text-indigo-300 
                   group-hover:text-white transition-colors duration-300">
                    Beta Feature
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {(["Easy", "Medium", "Hard"] as const).map(diff => (
                <button
                  key={diff}
                  disabled={generating !== null}
                  onClick={() => handleGenerateAI(diff)}
                  className={cn(
                    "px-6 py-3 rounded-xl font-black uppercase tracking-wider text-xs flex items-center gap-2 transition-all",
                    generating === diff
                      ? "bg-white/10 text-white/40 cursor-wait"
                      : "bg-gradient-to-r from-white to-white/90 text-black hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/20"
                  )}
                >
                  {generating === diff ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
                      Forging...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-3.5 h-3.5" />
                      Forge {diff}
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Filter Bar */}
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          selectedDifficulty={selectedDifficulty}
          onDifficultyChange={setSelectedDifficulty}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {/* Problems Grid */}
        {loading ? (
          <LoadingSkeleton />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredProblems.map((problem, idx) => (
                  <ProblemCard
                    key={problem.id}
                    problem={problem}
                    index={idx}
                    onSelect={(p) => {
                      onSelect(p);
                      navigate(`/solver/${p.id}`);
                    }}
                  />
                ))}
              </AnimatePresence>
            </div>

            {filteredProblems.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-32 text-center space-y-6"
              >
                <div className="w-24 h-24 mx-auto bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-full flex items-center justify-center">
                  <Code2 className="w-10 h-10 text-white/20" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black uppercase tracking-tighter">No Challenges Found</h3>
                  <p className="text-white/40 max-w-md mx-auto">
                    Try adjusting your filters or generate a custom challenge with AI.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSearch("");
                    setSelectedDifficulty(null);
                  }}
                  className="px-6 py-3 bg-indigo-500 rounded-xl font-bold text-sm hover:bg-indigo-600 transition-colors"
                >
                  Clear All Filters
                </button>
              </motion.div>
            )}
          </>
        )}

        {/* Verified Badges Showcase */}
        {user.sbts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="pt-16 border-t border-white/10"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="space-y-1">
                <h2 className="text-2xl md:text-3xl font-black tracking-tighter uppercase flex items-center gap-3">
                  <Crown className="text-yellow-500 w-7 h-7" />
                  Soulbound Collection
                </h2>
                <p className="text-white/40 text-sm">Your on-chain proof of skill and achievement.</p>
              </div>
              <div className="group relative flex items-center justify-center px-4 py-1.5 w-fit min-w-[120px] 
                bg-emerald-500/5 hover:bg-emerald-500/10 
                backdrop-blur-md rounded-full border border-emerald-500/30 
                transition-all duration-300 ease-in-out cursor-default overflow-hidden">

                {/* The Inner Content Container (Flex ensures X/Y centering) */}
                <div className="relative z-10 flex items-center justify-center gap-2">

                  {/* Centered Text */}
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 
                   group-hover:text-emerald-300 transition-colors duration-300 whitespace-nowrap">
                    Verified on-chain
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {user.sbts.map((badge, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="group relative p-6 bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 rounded-2xl flex flex-col items-center text-center hover:border-indigo-500/30 transition-all cursor-default"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity" />
                  {/* --- Refined Badge Component --- */}
                  <div className="relative z-10 flex flex-col items-center p-4 space-y-3.5 text-center bg-white/[0.03] backdrop-blur-sm rounded-2xl border border-white/10 shadow-inner hover:bg-white/[0.07] transition-all duration-300">

                    {/* Icon Container with Improved Gradient and Centering */}
                    <div className="w-16 h-16 rounded-full flex items-center justify-center relative
                  bg-gradient-to-br from-indigo-600/20 via-purple-600/10 to-indigo-600/20
                  before:absolute before:inset-0 before:rounded-full before:bg-white/5 before:opacity-0 group-hover:before:opacity-100 before:transition-opacity
                  group-hover:scale-110 transition-transform duration-300 ease-out shadow-md">

                      <ShieldCheck
                        className="text-indigo-300 w-8 h-8 
                 relative z-10 
                 flex items-center justify-center 
                 group-hover:text-indigo-200 group-hover:drop-shadow-[0_0_8px_rgba(165,180,252,0.5)] 
                 transition-all"
                        strokeWidth={1.5}
                      />
                    </div>

                    <div className="space-y-1">
                      {/* Primary Badge Text */}
                      <p className="font-extrabold text-sm tracking-tight text-white/95 leading-tight">
                        {badge || "Verified Tier"}
                      </p>

                      {/* Subtitle / Type Text */}
                      <p className="text-[9px] text-indigo-200/50 uppercase font-black tracking-[0.15em] leading-none">
                        Soulbound NFT
                      </p>
                    </div>
                  </div>
                  {/* --- End Badge Component --- */}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Add custom animation keyframes */}
      <style>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
};