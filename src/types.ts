// src/types.ts
export interface Problem {
  id: number | string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Advanced' | 'Expert';
  reward: string; // Make sure this is string, not number
  constraints: string[];
  examples: { input: string; output: string }[];
  initialCode: string;
  testCases?: { input: string; output: string; hidden?: boolean }[];
  solvedCount?: number;
  successRate?: number;
}

export interface UserState {
  connected: boolean;
  address: string | null;
  sbts: string[];
  balance: string;
}
