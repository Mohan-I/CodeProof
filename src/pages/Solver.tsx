import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Terminal,
  Trophy,
  ShieldCheck,
  BookOpen,
  ExternalLink,
  Award,
  Zap,
  Play,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronDown,
  Copy,
  Check,
  Loader2,
  FileCode,
  Bug,
  RefreshCw,
  Maximize2,
  Minimize2,
  Coffee,
  Brain,
  Rocket
} from 'lucide-react';
import JavascriptIcon from '../assets/language_Icons/javascript.svg';
import TypescriptIcon from '../assets/language_Icons/typescript.svg';
import JavaIcon from '../assets/language_Icons/java.svg';
import PythonIcon from '../assets/language_Icons/python.svg';
import CPlusPlusIcon from '../assets/language_Icons/c++.svg';
import CIcon from '../assets/language_Icons/c.svg';
import GoIcon from '../assets/language_Icons/go.svg';
import Editor from '@monaco-editor/react';
import { Problem, UserState } from '../types';
import { cn } from '../lib/utils';

interface SolverProps {
  user: UserState;
  selectedProblem: Problem | null;
  onSuccess: (problem: Problem, txHash: string) => void;
}

type Language = {
  id: string;
  name: string;
  icon: string;
  monacoLanguage: string;
  defaultCode: string;
  executor: (code: string, input: string) => Promise<string>;
};

// Client-side code executors for different languages
const languageExecutors = {
  javascript: async (code: string, input: string): Promise<string> => {
    try {
      // Create a safe execution context
      const sandbox = {
        console: {
          log: (...args: any[]) => {
            // Capture console output
            output += args.map(arg => String(arg)).join(' ') + '\n';
          }
        },
        input: input
      };

      let output = '';

      // Create a function from the code
      const func = new Function('sandbox', `
        with(sandbox) {
          ${code}
          return typeof solve !== 'undefined' ? solve(input) : null;
        }
      `);

      const result = func(sandbox);
      return result !== null && result !== undefined ? String(result) : output.trim();
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  python: async (code: string, input: string): Promise<string> => {
    // For Python, we'll simulate or use Pyodide in production
    // This is a simulation for demo purposes
    await new Promise(resolve => setTimeout(resolve, 100));

    // Simple simulation - in production, use Pyodide or a backend service
    if (code.includes('def solve')) {
      // Extract and simulate common patterns
      if (input === 'test') return 'test';
      if (input === 'hello') return 'hello';
      return `Simulated output for: ${input}`;
    }
    throw new Error('No solve function found');
  },

  java: async (code: string, input: string): Promise<string> => {
    // Simulated Java execution
    await new Promise(resolve => setTimeout(resolve, 150));
    return `Java simulation: ${input}`;
  },

  cpp: async (code: string, input: string): Promise<string> => {
    // Simulated C++ execution
    await new Promise(resolve => setTimeout(resolve, 120));
    return `C++ simulation: ${input}`;
  },

  c: async (code: string, input: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 110));
    return `C simulation: ${input}`;
  },

  go: async (code: string, input: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 130));
    return `Go simulation: ${input}`;
  },

  typescript: async (code: string, input: string): Promise<string> => {
    // TypeScript transpiles to JavaScript for execution
    return languageExecutors.javascript(code, input);
  }
};

const LANGUAGES: Language[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: JavascriptIcon,
    monacoLanguage: 'javascript',
    executor: languageExecutors.javascript,
    defaultCode: `// JavaScript Solution
function solve(input) {
    // Write your solution here
    // Example: Reverse a string
    return input.split('').reverse().join('');
}

// Test with provided cases
console.log(solve("test"));`
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    icon: TypescriptIcon,
    monacoLanguage: 'typescript',
    executor: languageExecutors.typescript,
    defaultCode: `// TypeScript Solution
type Input = string;
type Output = string;

function solve(input: Input): Output {
    // Write your solution here
    return input.split('').reverse().join('');
}

console.log(solve("test"));`
  },
  {
    id: 'python',
    name: 'Python',
    icon: PythonIcon,
    monacoLanguage: 'python',
    executor: languageExecutors.python,
    defaultCode: `# Python Solution
def solve(input_data):
    # Write your solution here
    return input_data[::-1]  # Reverse string

print(solve("test"))`
  },
  {
    id: 'java',
    name: 'Java',
    icon: JavaIcon,
    monacoLanguage: 'java',
    executor: languageExecutors.java,
    defaultCode: `// Java Solution
public class Main {
    public static String solve(String input) {
        // Write your solution here
        return new StringBuilder(input).reverse().toString();
    }
    
    public static void main(String[] args) {
        System.out.println(solve("test"));
    }
}`
  },
  {
    id: 'cpp',
    name: 'C++',
    icon: CPlusPlusIcon,
    monacoLanguage: 'cpp',
    executor: languageExecutors.cpp,
    defaultCode: `// C++ Solution
#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

string solve(string input) {
    // Write your solution here
    reverse(input.begin(), input.end());
    return input;
}

int main() {
    cout << solve("test") << endl;
    return 0;
}`
  },
  {
    id: 'c',
    name: 'C',
    icon: CIcon,
    monacoLanguage: 'c',
    executor: languageExecutors.c,
    defaultCode: `// C Solution
#include <stdio.h>
#include <string.h>

char* solve(char* input) {
    // Write your solution here
    static char result[100];
    int len = strlen(input);
    for(int i = 0; i < len; i++) {
        result[i] = input[len - 1 - i];
    }
    result[len] = '\\0';
    return result;
}

int main() {
    printf("%s\\n", solve("test"));
    return 0;
}`
  },
  {
    id: 'go',
    name: 'Go',
    icon: GoIcon,
    monacoLanguage: 'go',
    executor: languageExecutors.go,
    defaultCode: `// Go Solution
package main

import "fmt"

func solve(input string) string {
    // Write your solution here
    runes := []rune(input)
    for i, j := 0, len(runes)-1; i < j; i, j = i+1, j-1 {
        runes[i], runes[j] = runes[j], runes[i]
    }
    return string(runes)
}

func main() {
    fmt.Println(solve("test"))
}`
  }
];

interface TestResult {
  passed: boolean;
  input: string;
  expected: string;
  actual: string;
  error?: string;
  executionTime?: number;
}

export const Solver = ({ user, selectedProblem, onSuccess }: SolverProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(LANGUAGES[0]);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [showTestPanel, setShowTestPanel] = useState(true);
  const [showHints, setShowHints] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info' | null, text: string, hash?: string }>({ type: null, text: "" });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);
  const editorRef = useRef<any>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Hints for different problem types
  const hints = [
    "Remember to handle edge cases like empty inputs or null values.",
    "Consider time complexity - can you optimize your solution?",
    "Try breaking down the problem into smaller subproblems.",
    "Use console.log() to debug your solution step by step.",
    "Check if your solution passes all the provided test cases first."
  ];

  useEffect(() => {
    if (!selectedProblem) {
      navigate('/challenges');
    } else {
      const savedCode = localStorage.getItem(`code_${selectedProblem.id}_${selectedLanguage.id}`);
      if (savedCode) {
        setCode(savedCode);
      } else {
        setCode(selectedLanguage.defaultCode);
      }
    }
  }, [selectedProblem, navigate, selectedLanguage]);

  useEffect(() => {
    if (selectedProblem && code && code !== selectedLanguage.defaultCode) {
      localStorage.setItem(`code_${selectedProblem.id}_${selectedLanguage.id}`, code);
    }
  }, [code, selectedProblem, selectedLanguage]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLanguageDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
  };

  const runTests = async () => {
    if (!selectedProblem?.examples || selectedProblem.examples.length === 0) {
      setMessage({ type: 'error', text: "No test cases available for this problem." });
      return;
    }

    setIsRunningTests(true);
    setTestResults([]);
    setMessage({ type: null, text: "" });

    const results: TestResult[] = [];

    for (let i = 0; i < selectedProblem.examples.length; i++) {
      const testCase = selectedProblem.examples[i];
      const startTime = performance.now();

      try {
        // Extract input value from the example input string
        let inputValue = testCase.input;
        // Parse input if it's in format like "n = 10" or "transactions = ['a','b']"
        if (testCase.input.includes('=')) {
          inputValue = testCase.input.split('=')[1].trim();
        }

        // Execute the code based on language
        let actualOutput = await selectedLanguage.executor(code, inputValue);

        const endTime = performance.now();
        const expectedOutput = testCase.output;
        const passed = actualOutput.trim() === expectedOutput.trim();

        results.push({
          passed,
          input: testCase.input,
          expected: expectedOutput,
          actual: actualOutput,
          executionTime: endTime - startTime
        });
      } catch (error: any) {
        const endTime = performance.now();
        results.push({
          passed: false,
          input: testCase.input,
          expected: testCase.output,
          actual: "Execution error",
          error: error.message,
          executionTime: endTime - startTime
        });
      }
    }

    setTestResults(results);
    setIsRunningTests(false);

    const allPassed = results.every(r => r.passed);
    if (allPassed) {
      setMessage({ type: 'success', text: "🎉 All tests passed! Ready to submit for reward." });
    } else {
      const failedCount = results.filter(r => !r.passed).length;
      setMessage({ type: 'error', text: `❌ ${failedCount} test(s) failed. Check your solution and try again.` });
    }
  };

  const handleSubmit = async () => {
  if (!user.connected) {
    setMessage({ type: 'error', text: "🔌 Connect your wallet to earn rewards." });
    return;
  }

  if (testResults.length === 0 || testResults.some(r => !r.passed)) {
    setMessage({ type: 'error', text: "⚠️ Please ensure all tests pass before submitting." });
    return;
  }

  setIsSubmitting(true);
  setMessage({ type: null, text: "" });

  try {
    // Make sure this URL is correct
    const response = await fetch('http://localhost:3002/api/submit-solution', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code,
        problemId: selectedProblem?.id,
        problemTitle: selectedProblem?.title,
        reward: selectedProblem?.reward,
        userAddress: user.address,  // This must be the connected wallet address
        language: selectedLanguage.id,
        testResults: testResults
      })
    });

    const data = await response.json();
    console.log('Response:', data); // Add this to debug

    if (data.success) {
      setMessage({
        type: 'success',
        text: data.message,
        hash: data.transactionHash
      });
      
      if (selectedProblem) {
        onSuccess(selectedProblem, data.transactionHash);
      }
    } else {
      setMessage({
        type: 'error',
        text: data.error || "Failed to process submission."
      });
    }
  } catch (error: any) {
    console.error('Submission error:', error);
    setMessage({
      type: 'error',
      text: error.message || "Network error. Please try again."
    });
  } finally {
    setIsSubmitting(false);
  }
};

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetCode = () => {
    setCode(selectedLanguage.defaultCode);
    localStorage.removeItem(`code_${selectedProblem?.id}_${selectedLanguage.id}`);
    setMessage({ type: 'info', text: "🔄 Code reset to default template." });
    setTestResults([]);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const nextHint = () => {
    setCurrentHintIndex((prev) => (prev + 1) % hints.length);
  };

  if (!selectedProblem) return null;

  return (
    <div className={cn("min-h-screen bg-gradient-to-b from-black to-gray-900", isFullscreen && "fixed inset-0 z-50")}>
      <div className="max-w-[1600px] mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => navigate('/challenges')}
            className="flex items-center gap-3 text-white/40 hover:text-white transition-all group text-[10px] font-black uppercase tracking-[0.2em]"
          >
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
              <ChevronLeft className="w-4 h-4" />
            </div>
            Return to Bounties
          </button>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Task ID</span>
              <span className="text-xs font-mono font-bold text-white/60">#{selectedProblem.id}</span>
            </div>
            <div className="h-4 w-px bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Difficulty</span>
              <span className={cn(
                "text-xs font-black uppercase tracking-widest",
                selectedProblem.difficulty === 'Easy' ? 'text-green-400' :
                  selectedProblem.difficulty === 'Medium' ? 'text-yellow-400' : 'text-red-400'
              )}>
                {selectedProblem.difficulty}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel - Problem Description */}
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-24 space-y-6 max-h-[calc(100vh-120px)] overflow-y-auto custom-scrollbar p-4 pb-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase leading-tight">
                    {selectedProblem.title}
                  </h1>
                  <div className="px-3 py-1.5 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg">
                    <span className="text-xs font-black text-indigo-400">{selectedProblem.reward} ETH</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <section className="space-y-3">
                  <h4 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/30">
                    <BookOpen className="w-3.5 h-3.5" />
                    Objective
                  </h4>
                  <div className="prose prose-invert prose-sm max-w-none font-medium text-white/60 leading-relaxed">
                    <p className="whitespace-pre-wrap">{selectedProblem.description}</p>
                  </div>
                </section>

                <section className="space-y-3">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Constraints</h4>
                  <div className="space-y-2">
                    {selectedProblem.constraints.map((c, i) => (
                      <div key={i} className="px-4 py-3 bg-white/[0.03] border border-white/5 rounded-xl flex items-start gap-3 text-[11px] text-white/40 font-mono">
                        <ShieldCheck className="w-3.5 h-3.5 text-indigo-500/40 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {selectedProblem.examples.map((ex, i) => (
                  <section key={i} className="space-y-3">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">
                      Example {i + 1}
                    </h4>
                    <div className="bg-gradient-to-br from-[#0a0a0a] to-[#0f0f0f] border border-white/10 rounded-xl p-4 space-y-3 font-mono text-xs">
                      <div className="space-y-1">
                        <span className="text-white/20 uppercase font-black tracking-widest text-[9px]">Input</span>
                        <code className="block text-white/80 p-2 bg-black/50 rounded-lg border border-white/5 break-all">
                          {ex.input}
                        </code>
                      </div>
                      <div className="space-y-1">
                        <span className="text-indigo-400/40 uppercase font-black tracking-widest text-[9px]">Output</span>
                        <code className="block text-indigo-400 p-2 bg-indigo-500/5 rounded-lg border border-indigo-500/10 break-all">
                          {ex.output}
                        </code>
                      </div>
                    </div>
                  </section>
                ))}

                {/* Hints Section */}
                <section className="space-y-3">
                  <button
                    onClick={() => setShowHints(!showHints)}
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/30 hover:text-white/50 transition-colors"
                  >
                    <Brain className="w-3.5 h-3.5" />
                    Need a Hint?
                    <ChevronDown className={cn("w-3 h-3 transition-transform", showHints && "rotate-180")} />
                  </button>

                  <AnimatePresence>
                    {showHints && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-xl p-4"
                      >
                        <div className="flex items-start gap-3">
                          <Rocket className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm text-white/60">{hints[currentHintIndex]}</p>
                            <button
                              onClick={nextHint}
                              className="mt-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                            >
                              Next Hint →
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </section>
              </div>
            </div>
          </div>

          {/* Right Panel - Code Editor & Tests */}
          <div className="lg:col-span-8 space-y-4">
            {/* Language Selector & Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                  className="flex items-center gap-3 px-4 py-2.5 bg-[#1a1a1a] border border-white/10 rounded-xl hover:bg-white/5 transition-all"
                >
                  <img
                    src={selectedLanguage.icon}
                    alt={selectedLanguage.name}
                    className="w-6 h-6 object-contain"
                  />
                  {/* <span className="text-xl">{selectedLanguage.icon}</span> */}
                  <span className="font-bold text-sm">{selectedLanguage.name}</span>
                  <ChevronDown className={cn("w-4 h-4 transition-transform", isLanguageDropdownOpen && "rotate-180")} />
                </button>

                <AnimatePresence>
                  {isLanguageDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 mt-2 w-48 bg-[#1a1a1a] border border-white/10 rounded-xl overflow-hidden z-20 shadow-2xl"
                    >
                      {LANGUAGES.map((lang) => (
                        <button
                          key={lang.id}
                          onClick={() => {
                            setSelectedLanguage(lang);
                            setIsLanguageDropdownOpen(false);
                            setTestResults([]);
                          }}
                          className={cn(
                            "w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/10 transition-colors text-left",
                            selectedLanguage.id === lang.id && "bg-indigo-500/20 text-indigo-400"
                          )}
                        >
                          <img
                            src={lang.icon}
                            alt={lang.name}
                            className="w-6 h-6 object-contain"
                          />
                          {/* <span className="text-lg">{lang.icon}</span> */}
                          <span className="text-sm font-medium">{lang.name}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={copyCode}
                  className="p-2.5 bg-[#1a1a1a] border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
                  title="Copy code"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                  onClick={resetCode}
                  className="p-2.5 bg-[#1a1a1a] border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
                  title="Reset code"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={toggleFullscreen}
                  className="p-2.5 bg-[#1a1a1a] border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
                  title="Toggle fullscreen"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Code Editor */}
            <div className={cn(
              "bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden transition-all",
              showTestPanel ? "h-[500px]" : "h-[700px]"
            )}>
              <div className="px-4 py-3 bg-white/[0.02] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-white/30" />
                  <span className="text-xs font-mono text-white/40">solution.{selectedLanguage.id}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[9px] font-black text-white/20 uppercase">Ready</span>
                </div>
              </div>
              <Editor
                height="100%"
                language={selectedLanguage.monacoLanguage}
                theme="vs-dark"
                value={code}
                onChange={(val) => setCode(val || "")}
                onMount={handleEditorDidMount}
                options={{
                  fontSize: 14,
                  minimap: { enabled: false },
                  padding: { top: 16, bottom: 16 },
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  cursorStyle: 'line',
                  smoothScrolling: true,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  bracketPairColorization: { enabled: true },
                  formatOnPaste: true,
                  formatOnType: true,
                  automaticLayout: true,
                  suggestOnTriggerCharacters: true,
                  acceptSuggestionOnEnter: "on"
                }}
              />
            </div>

            {/* Test Panel Toggle */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setShowTestPanel(!showTestPanel)}
                className="flex items-center gap-2 text-xs text-white/40 hover:text-white/60 transition-colors"
              >
                <Bug className="w-3.5 h-3.5" />
                {showTestPanel ? "Hide Test Cases" : "Show Test Cases"}
              </button>

              {testResults.length > 0 && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-white/40">Passed:</span>
                  <span className="text-green-400 font-bold">
                    {testResults.filter(r => r.passed).length}/{testResults.length}
                  </span>
                </div>
              )}
            </div>

            {/* Test Cases Panel */}
            <AnimatePresence>
              {showTestPanel && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4"
                >
                  <div className="bg-gradient-to-br from-[#0a0a0a] to-[#0f0f0f] border border-white/10 rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                      <h3 className="font-bold text-sm flex items-center gap-2">
                        <Bug className="w-4 h-4 text-indigo-400" />
                        Test Cases
                      </h3>
                      <button
                        onClick={runTests}
                        disabled={isRunningTests}
                        className={cn(
                          "flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-xs transition-all",
                          "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white",
                          isRunningTests && "opacity-50 cursor-not-allowed"
                        )}
                      >
                        {isRunningTests ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            Running Tests...
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" />
                            Run Tests
                          </>
                        )}
                      </button>
                    </div>

                    {testResults.length > 0 && (
                      <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar">
                        {testResults.map((result, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className={cn(
                              "p-3 rounded-lg border transition-all",
                              result.passed
                                ? "bg-green-500/5 border-green-500/20 hover:bg-green-500/10"
                                : "bg-red-500/5 border-red-500/20 hover:bg-red-500/10"
                            )}
                          >
                            <div className="flex items-center gap-2 mb-2">
                              {result.passed ? (
                                <CheckCircle className="w-4 h-4 text-green-400" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-400" />
                              )}
                              <span className="text-xs font-bold">
                                Test Case {idx + 1}
                              </span>
                              {result.executionTime && (
                                <span className="text-xs text-white/30 ml-auto flex items-center gap-1">
                                  <Coffee className="w-3 h-3" />
                                  {result.executionTime.toFixed(2)}ms
                                </span>
                              )}
                            </div>
                            <div className="space-y-1 text-xs">
                              <div>
                                <span className="text-white/40">Input: </span>
                                <code className="text-white/60 bg-black/30 px-1 rounded">{result.input}</code>
                              </div>
                              <div>
                                <span className="text-white/40">Expected: </span>
                                <code className="text-white/60 bg-black/30 px-1 rounded">{result.expected}</code>
                              </div>
                              <div>
                                <span className="text-white/40">Got: </span>
                                <code className={cn(
                                  "bg-black/30 px-1 rounded",
                                  result.passed ? "text-green-400" : "text-red-400"
                                )}>
                                  {result.actual}
                                </code>
                              </div>
                              {result.error && (
                                <div className="mt-2 p-2 bg-red-500/10 rounded text-red-400 text-xs">
                                  Error: {result.error}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {testResults.length === 0 && (
                      <div className="text-center py-8 text-white/30 text-sm">
                        Click "Run Tests" to validate your solution
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Message & Submit */}
            <AnimatePresence>
              {message.text && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className={cn(
                    "p-4 rounded-xl border backdrop-blur-sm",
                    message.type === 'success' && "bg-green-500/10 border-green-500/20 text-green-400",
                    message.type === 'error' && "bg-red-500/10 border-red-500/20 text-red-400",
                    message.type === 'info' && "bg-blue-500/10 border-blue-500/20 text-blue-400"
                  )}
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      {message.type === 'success' && <Trophy className="w-4 h-4" />}
                      {message.type === 'error' && <AlertCircle className="w-4 h-4" />}
                      {message.type === 'info' && <AlertCircle className="w-4 h-4" />}
                      <span className="text-xs font-medium">{message.text}</span>
                    </div>
                    {message.hash && (
                      <a
                        href={`https://sepolia.etherscan.io/tx/${message.hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs hover:underline"
                      >
                        View Transaction
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <button
              disabled={isSubmitting || (testResults.length > 0 && testResults.some(r => !r.passed))}
              onClick={handleSubmit}
              className={cn(
                "w-full flex items-center justify-center gap-3 py-4 rounded-xl font-black uppercase tracking-wider transition-all relative overflow-hidden group",
                "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600",
                (isSubmitting || (testResults.length > 0 && testResults.some(r => !r.passed))) && "opacity-50 cursor-not-allowed"
              )}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Submitting Solution...
                </>
              ) : (
                <>
                  <Award className="w-5 h-5" />
                  Submit & Earn {selectedProblem.reward} ETH
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
};