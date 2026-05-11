// src/components/FilterBar.tsx
import React from 'react';
import { Search, Filter, X, TrendingUp, Clock, Award } from 'lucide-react';
import { cn } from '../lib/utils';

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedDifficulty: string | null;
  onDifficultyChange: (difficulty: string | null) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

const difficulties = ['All', 'Easy', 'Medium', 'Hard', 'Advanced', 'Intermediate', 'Expert'];
const sortOptions = [
  { value: 'reward', label: 'Highest Reward', icon: Award },
  { value: 'difficulty', label: 'Difficulty', icon: TrendingUp },
  { value: 'popular', label: 'Most Popular', icon: Clock }
];

export const FilterBar: React.FC<FilterBarProps> = ({
  search,
  onSearchChange,
  selectedDifficulty,
  onDifficultyChange,
  sortBy,
  onSortChange
}) => {
  return (
    <div className="space-y-6">
      {/* Search and Filter Row */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-indigo-400 transition-colors" />
          <input
            type="text"
            placeholder="Search by title, difficulty, or reward..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-indigo-500/50 transition-all font-medium text-sm focus:bg-white/10"
          />
          {search && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-white/30" />
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {difficulties.map((diff) => (
              <button
                key={diff}
                onClick={() => onDifficultyChange(diff === 'All' ? null : diff)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap",
                  (selectedDifficulty === diff || (diff === 'All' && !selectedDifficulty))
                    ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                    : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/60"
                )}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sort Options */}
      <div className="flex items-center justify-end gap-2">
        <span className="text-[10px] font-black uppercase tracking-wider text-white/30">Sort by:</span>
        {sortOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onSortChange(option.value)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all",
              sortBy === option.value
                ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                : "text-white/30 hover:text-white/50"
            )}
          >
            <option.icon className="w-3 h-3" />
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};