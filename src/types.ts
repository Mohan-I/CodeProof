// src/types.ts
export interface Problem {
  id: number | string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Advanced' | 'Expert';
  reward: string;
  constraints: string[];
  examples: { input: string; output: string }[];
  // CHANGE: Make initialCode support per-language templates
  initialCode?: {
    javascript?: string;
    typescript?: string;
    python?: string;
    java?: string;
    cpp?: string;
    c?: string;
    go?: string;
  };
  // Keep this for backward compatibility or as a fallback
  defaultCode?: string;
  testCases?: { input: string; output: string; hidden?: boolean }[];
  solvedCount?: number;
  successRate?: number;
  badge?: string;
}