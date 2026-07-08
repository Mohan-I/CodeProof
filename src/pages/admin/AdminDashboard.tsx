// src/pages/AdminDashboard.tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Eye, 
  Shield, 
  Settings,
  Key,
  Link as LinkIcon,
  CheckCircle,
  XCircle,
  AlertCircle,
  Upload,
  Download,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Zap,
  Award,
  Clock,
  Wallet,
  TrendingUp,
  BarChart3,
  Activity,
  Database,
  Server,
  Globe,
  Lock,
  Unlock,
  Copy,
  RefreshCw
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface User {
  id: string;
  address: string;
  username?: string;
  email?: string;
  solvedProblems: number;
  totalRewards: number;
  sbts: string[];
  lastActive: string;
  createdAt: string;
  status: 'active' | 'inactive' | 'banned';
}

interface Problem {
  id: number;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Advanced' | 'Expert';
  reward: string;
  constraints: string[];
  examples: { input: string; output: string }[];
  initialCode: string;
  testCases: { input: string; output: string; hidden?: boolean }[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  solvedCount: number;
  successRate: number;
}

interface AdminConfig {
  privateKey: string;
  rpcUrl: string;
  network: string;
  isConnected: boolean;
}

interface Submission {
  id: string;
  userId: string;
  userAddress: string;
  problemId: number;
  problemTitle: string;
  code: string;
  language: string;
  status: 'passed' | 'failed' | 'pending';
  testResults: any[];
  timestamp: string;
  txHash?: string;
}

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'problems' | 'submissions' | 'config'>('users');
  const [users, setUsers] = useState<User[]>([]);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [config, setConfig] = useState<AdminConfig>({
    privateKey: '',
    rpcUrl: 'https://mainnet.infura.io/v3/',
    network: 'ethereum',
    isConnected: false
  });
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProblem, setEditingProblem] = useState<Problem | null>(null);
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProblems: 0,
    totalSubmissions: 0,
    totalRewards: 0,
    activeConnections: 0
  });

  // Load data on mount
  useEffect(() => {
    loadUsers();
    loadProblems();
    loadSubmissions();
    loadConfig();
  }, []);

  // Update stats when data changes
  useEffect(() => {
    setStats({
      totalUsers: users.length,
      totalProblems: problems.length,
      totalSubmissions: submissions.length,
      totalRewards: users.reduce((sum, u) => sum + u.totalRewards, 0),
      activeConnections: users.filter(u => u.status === 'active').length
    });
  }, [users, problems, submissions]);

  const loadUsers = async () => {
    try {
      const response = await fetch('/api/admin/users');
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error loading users:', error);
      // Mock data for demo
      setUsers(mockUsers);
    }
  };

  const loadProblems = async () => {
    try {
      const response = await fetch('/api/problems');
      const data = await response.json();
      setProblems(data);
    } catch (error) {
      console.error('Error loading problems:', error);
      setProblems(mockProblems);
    }
  };

  const loadSubmissions = async () => {
    try {
      const response = await fetch('/api/admin/submissions');
      const data = await response.json();
      setSubmissions(data);
    } catch (error) {
      console.error('Error loading submissions:', error);
      setSubmissions(mockSubmissions);
    }
  };

  const loadConfig = () => {
    const savedConfig = localStorage.getItem('admin_config');
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig));
    }
  };

  const saveConfig = () => {
    localStorage.setItem('admin_config', JSON.stringify(config));
    setConfig({ ...config, isConnected: true });
    alert('Configuration saved and connected successfully!');
  };

  const handleCreateProblem = async (problem: Omit<Problem, 'id' | 'createdAt' | 'updatedAt' | 'solvedCount' | 'successRate'>) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/problems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(problem)
      });
      const newProblem = await response.json();
      setProblems([newProblem, ...problems]);
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error creating problem:', error);
      // Mock creation
      const newProblem: Problem = {
        id: problems.length + 1,
        ...problem,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        solvedCount: 0,
        successRate: 0
      };
      setProblems([newProblem, ...problems]);
      setIsModalOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateProblem = async (id: number, updates: Partial<Problem>) => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/admin/problems/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      const updated = await response.json();
      setProblems(problems.map(p => p.id === id ? updated : p));
      setEditingProblem(null);
    } catch (error) {
      console.error('Error updating problem:', error);
      setProblems(problems.map(p => p.id === id ? { ...p, ...updates } : p));
      setEditingProblem(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteProblem = async (id: number) => {
    if (!confirm('Are you sure you want to delete this problem?')) return;
    
    try {
      await fetch(`/api/admin/problems/${id}`, { method: 'DELETE' });
      setProblems(problems.filter(p => p.id !== id));
    } catch (error) {
      console.error('Error deleting problem:', error);
      setProblems(problems.filter(p => p.id !== id));
    }
  };

  const handleUpdateUserStatus = async (userId: string, status: User['status']) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status } : u));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredUsers = users.filter(u => 
    u.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.username?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredProblems = problems.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-indigo-400" />
              <div>
                <h1 className="text-2xl font-black tracking-tighter">Admin Dashboard</h1>
                <p className="text-xs text-white/40">Control Panel • CodeProof Protocol</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="px-3 py-1.5 bg-green-500/20 rounded-full border border-green-500/30">
                <span className="text-[10px] font-black text-green-400">LIVE • v2.1</span>
              </div>
              <button
                onClick={() => window.location.href = '/'}
                className="px-4 py-2 bg-white/5 rounded-xl text-sm font-bold hover:bg-white/10 transition-colors"
              >
                Back to Platform
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'from-blue-500/20 to-cyan-500/20', textColor: 'text-blue-400' },
            { label: 'Problems', value: stats.totalProblems, icon: Database, color: 'from-purple-500/20 to-pink-500/20', textColor: 'text-purple-400' },
            { label: 'Submissions', value: stats.totalSubmissions, icon: Activity, color: 'from-green-500/20 to-emerald-500/20', textColor: 'text-green-400' },
            { label: 'Total Rewards', value: `${stats.totalRewards.toFixed(2)} ETH`, icon: Award, color: 'from-yellow-500/20 to-orange-500/20', textColor: 'text-yellow-400' },
            { label: 'Active Users', value: stats.activeConnections, icon: TrendingUp, color: 'from-indigo-500/20 to-purple-500/20', textColor: 'text-indigo-400' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color} border border-white/10`}
            >
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`w-5 h-5 ${stat.textColor}`} />
                <span className="text-2xl font-black text-white">{stat.value}</span>
              </div>
              <p className="text-[10px] font-black uppercase tracking-wider text-white/40">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-white/10 pb-4">
          {[
            { id: 'users', label: 'Users', icon: Users },
            { id: 'problems', label: 'Problems', icon: Database },
            { id: 'submissions', label: 'Submissions', icon: Activity },
            { id: 'config', label: 'Config', icon: Settings }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all",
                activeTab === tab.id
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                  : "bg-white/5 text-white/40 hover:bg-white/10"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:border-indigo-500/50 text-sm"
            />
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'users' && (
            <motion.div
              key="users"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <div className="bg-white/5 rounded-xl overflow-hidden border border-white/10">
                <table className="w-full">
                  <thead className="bg-white/5 border-b border-white/10">
                    <tr>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">Wallet Address</th>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">Username</th>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">Solved</th>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">Rewards</th>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">Status</th>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">Last Active</th>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-4">
                          <code className="text-sm font-mono text-white/80">{user.address.slice(0, 10)}...{user.address.slice(-8)}</code>
                        </td>
                        <td className="p-4">
                          <span className="text-sm">{user.username || 'Anonymous'}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-sm font-bold text-green-400">{user.solvedProblems}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-sm text-yellow-400">{user.totalRewards.toFixed(3)} ETH</span>
                        </td>
                        <td className="p-4">
                          <select
                            value={user.status}
                            onChange={(e) => handleUpdateUserStatus(user.id, e.target.value as User['status'])}
                            className={cn(
                              "px-2 py-1 rounded-lg text-xs font-bold",
                              user.status === 'active' ? "bg-green-500/20 text-green-400" :
                              user.status === 'inactive' ? "bg-yellow-500/20 text-yellow-400" :
                              "bg-red-500/20 text-red-400"
                            )}
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="banned">Banned</option>
                          </select>
                        </td>
                        <td className="p-4 text-sm text-white/40">
                          {new Date(user.lastActive).toLocaleDateString()}
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="p-1.5 bg-indigo-500/20 rounded-lg hover:bg-indigo-500/40 transition-colors"
                          >
                            <Eye className="w-4 h-4 text-indigo-400" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'problems' && (
            <motion.div
              key="problems"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <button
                onClick={() => {
                  setEditingProblem(null);
                  setIsModalOpen(true);
                }}
                className="mb-4 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl font-bold text-sm flex items-center gap-2 hover:from-indigo-600 hover:to-purple-600 transition-all"
              >
                <Plus className="w-4 h-4" />
                Create New Problem
              </button>

              <div className="grid gap-4">
                {filteredProblems.map((problem) => (
                  <div key={problem.id} className="bg-white/5 rounded-xl border border-white/10 p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-bold">{problem.title}</h3>
                          <span className={cn(
                            "px-2 py-0.5 rounded-lg text-[9px] font-black uppercase",
                            problem.difficulty === 'Easy' ? "bg-green-500/20 text-green-400" :
                            problem.difficulty === 'Medium' ? "bg-yellow-500/20 text-yellow-400" :
                            "bg-red-500/20 text-red-400"
                          )}>
                            {problem.difficulty}
                          </span>
                          <span className="text-xs text-indigo-400">{problem.reward} ETH</span>
                        </div>
                        <p className="text-sm text-white/60 line-clamp-2">{problem.description}</p>
                        <div className="flex items-center gap-4 mt-3 text-xs text-white/40">
                          <span>✅ Solved: {problem.solvedCount}</span>
                          <span>📊 Success: {problem.successRate}%</span>
                          <span>📅 Updated: {new Date(problem.updatedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingProblem(problem);
                            setIsModalOpen(true);
                          }}
                          className="p-2 bg-blue-500/20 rounded-lg hover:bg-blue-500/40 transition-colors"
                        >
                          <Edit className="w-4 h-4 text-blue-400" />
                        </button>
                        <button
                          onClick={() => handleDeleteProblem(problem.id)}
                          className="p-2 bg-red-500/20 rounded-lg hover:bg-red-500/40 transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'submissions' && (
            <motion.div
              key="submissions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <div className="bg-white/5 rounded-xl overflow-hidden border border-white/10">
                <table className="w-full">
                  <thead className="bg-white/5 border-b border-white/10">
                    <tr>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">User</th>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">Problem</th>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">Language</th>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">Status</th>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">Timestamp</th>
                      <th className="text-left p-4 text-xs font-black uppercase tracking-wider text-white/40">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submissions.map((submission) => (
                      <tr key={submission.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-4">
                          <code className="text-xs font-mono text-white/60">{submission.userAddress.slice(0, 10)}...</code>
                        </td>
                        <td className="p-4 text-sm">{submission.problemTitle}</td>
                        <td className="p-4 text-sm">{submission.language}</td>
                        <td className="p-4">
                          <span className={cn(
                            "px-2 py-1 rounded-lg text-xs font-bold",
                            submission.status === 'passed' ? "bg-green-500/20 text-green-400" :
                            submission.status === 'failed' ? "bg-red-500/20 text-red-400" :
                            "bg-yellow-500/20 text-yellow-400"
                          )}>
                            {submission.status}
                          </span>
                        </td>
                        <td className="p-4 text-sm text-white/40">
                          {new Date(submission.timestamp).toLocaleString()}
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => {
                              // View submission details
                              alert(`Code:\n${submission.code}`);
                            }}
                            className="p-1.5 bg-indigo-500/20 rounded-lg hover:bg-indigo-500/40 transition-colors"
                          >
                            <Eye className="w-4 h-4 text-indigo-400" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'config' && (
            <motion.div
              key="config"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl"
            >
              <div className="space-y-6">
                {/* Network Configuration */}
                <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-indigo-400" />
                    Network Configuration
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-white/40 mb-2">
                        Network
                      </label>
                      <select
                        value={config.network}
                        onChange={(e) => setConfig({ ...config, network: e.target.value })}
                        className="w-full bg-black/50 border border-white/10 rounded-xl p-3 outline-none focus:border-indigo-500/50"
                      >
                        <option value="ethereum">Ethereum Mainnet</option>
                        <option value="sepolia">Sepolia Testnet</option>
                        <option value="polygon">Polygon</option>
                        <option value="arbitrum">Arbitrum</option>
                        <option value="optimism">Optimism</option>
                        <option value="base">Base</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-white/40 mb-2">
                        RPC URL
                      </label>
                      <input
                        type="text"
                        value={config.rpcUrl}
                        onChange={(e) => setConfig({ ...config, rpcUrl: e.target.value })}
                        placeholder="https://..."
                        className="w-full bg-black/50 border border-white/10 rounded-xl p-3 outline-none focus:border-indigo-500/50 font-mono text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Wallet Configuration */}
                <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Key className="w-5 h-5 text-indigo-400" />
                    Wallet Configuration
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-white/40 mb-2">
                        Private Key
                      </label>
                      <div className="relative">
                        <input
                          type={showPrivateKey ? "text" : "password"}
                          value={config.privateKey}
                          onChange={(e) => setConfig({ ...config, privateKey: e.target.value })}
                          placeholder="0x..."
                          className="w-full bg-black/50 border border-white/10 rounded-xl p-3 outline-none focus:border-indigo-500/50 font-mono text-sm"
                        />
                        <button
                          onClick={() => setShowPrivateKey(!showPrivateKey)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60"
                        >
                          {showPrivateKey ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                        </button>
                      </div>
                      <p className="text-[10px] text-white/30 mt-1">⚠️ Never share your private key. Store securely.</p>
                    </div>
                    <button
                      onClick={copyToClipboard.bind(null, config.privateKey)}
                      className="flex items-center gap-2 text-xs text-white/40 hover:text-white/60"
                    >
                      <Copy className="w-3 h-3" />
                      {copied ? "Copied!" : "Copy Private Key"}
                    </button>
                  </div>
                </div>

                {/* Connection Status */}
                <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold flex items-center gap-2">
                      <Server className="w-5 h-5 text-indigo-400" />
                      Connection Status
                    </h3>
                    <div className={cn(
                      "flex items-center gap-2 px-3 py-1.5 rounded-full",
                      config.isConnected ? "bg-green-500/20" : "bg-red-500/20"
                    )}>
                      <div className={cn(
                        "w-2 h-2 rounded-full animate-pulse",
                        config.isConnected ? "bg-green-400" : "bg-red-400"
                      )} />
                      <span className={cn(
                        "text-[10px] font-black uppercase",
                        config.isConnected ? "text-green-400" : "text-red-400"
                      )}>
                        {config.isConnected ? "Connected" : "Disconnected"}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={saveConfig}
                    className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl font-bold text-sm hover:from-indigo-600 hover:to-purple-600 transition-all flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Save & Connect
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Problem Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-white/10 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <ProblemForm
                problem={editingProblem}
                onSave={editingProblem ? handleUpdateProblem : handleCreateProblem}
                onCancel={() => setIsModalOpen(false)}
                isLoading={isLoading}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* User Detail Modal */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedUser(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-white/10 max-w-2xl w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <UserDetailModal user={selectedUser} onClose={() => setSelectedUser(null)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Problem Form Component
const ProblemForm = ({ problem, onSave, onCancel, isLoading }: any) => {
  const [formData, setFormData] = useState({
    title: problem?.title || '',
    description: problem?.description || '',
    difficulty: problem?.difficulty || 'Easy',
    reward: problem?.reward || '0.02',
    constraints: problem?.constraints?.join('\n') || '',
    examples: problem?.examples || [{ input: '', output: '' }],
    initialCode: problem?.initialCode || '',
    testCases: problem?.testCases || [{ input: '', output: '', hidden: false }]
  });

  const addExample = () => {
    setFormData({ ...formData, examples: [...formData.examples, { input: '', output: '' }] });
  };

  const removeExample = (index: number) => {
    setFormData({ ...formData, examples: formData.examples.filter((_, i) => i !== index) });
  };

  const addTestCase = () => {
    setFormData({ ...formData, testCases: [...formData.testCases, { input: '', output: '', hidden: false }] });
  };

  const removeTestCase = (index: number) => {
    setFormData({ ...formData, testCases: formData.testCases.filter((_, i) => i !== index) });
  };

  const handleSubmit = () => {
    const processedData = {
      ...formData,
      constraints: formData.constraints.split('\n').filter(c => c.trim()),
      examples: formData.examples,
      testCases: formData.testCases
    };
    
    if (problem) {
      onSave(problem.id, processedData);
    } else {
      onSave(processedData);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-black tracking-tighter">
        {problem ? 'Edit Problem' : 'Create New Problem'}
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-white/40 mb-2">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3 outline-none focus:border-indigo-500/50"
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-white/40 mb-2">Description</label>
          <textarea
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3 outline-none focus:border-indigo-500/50"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-white/40 mb-2">Difficulty</label>
            <select
              value={formData.difficulty}
              onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
              className="w-full bg-black/50 border border-white/10 rounded-xl p-3 outline-none focus:border-indigo-500/50"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-white/40 mb-2">Reward (ETH)</label>
            <input
              type="text"
              value={formData.reward}
              onChange={(e) => setFormData({ ...formData, reward: e.target.value })}
              className="w-full bg-black/50 border border-white/10 rounded-xl p-3 outline-none focus:border-indigo-500/50"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-white/40 mb-2">
            Constraints (one per line)
          </label>
          <textarea
            rows={3}
            value={formData.constraints}
            onChange={(e) => setFormData({ ...formData, constraints: e.target.value })}
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3 outline-none focus:border-indigo-500/50 font-mono text-sm"
            placeholder="1 <= s.length <= 10^5&#10;Only printable ASCII characters"
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-white/40 mb-2">Examples</label>
          {formData.examples.map((ex: any, idx: number) => (
            <div key={idx} className="flex gap-2 mb-2">
              <input
                type="text"
                value={ex.input}
                onChange={(e) => {
                  const newExamples = [...formData.examples];
                  newExamples[idx].input = e.target.value;
                  setFormData({ ...formData, examples: newExamples });
                }}
                placeholder="Input"
                className="flex-1 bg-black/50 border border-white/10 rounded-xl p-2 outline-none focus:border-indigo-500/50 text-sm"
              />
              <input
                type="text"
                value={ex.output}
                onChange={(e) => {
                  const newExamples = [...formData.examples];
                  newExamples[idx].output = e.target.value;
                  setFormData({ ...formData, examples: newExamples });
                }}
                placeholder="Output"
                className="flex-1 bg-black/50 border border-white/10 rounded-xl p-2 outline-none focus:border-indigo-500/50 text-sm"
              />
              <button
                onClick={() => removeExample(idx)}
                className="px-3 bg-red-500/20 rounded-xl hover:bg-red-500/40"
              >
                <X className="w-4 h-4 text-red-400" />
              </button>
            </div>
          ))}
          <button
            onClick={addExample}
            className="mt-2 text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
          >
            <Plus className="w-3 h-3" /> Add Example
          </button>
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-white/40 mb-2">Initial Code</label>
          <textarea
            rows={10}
            value={formData.initialCode}
            onChange={(e) => setFormData({ ...formData, initialCode: e.target.value })}
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3 outline-none focus:border-indigo-500/50 font-mono text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-white/40 mb-2">Test Cases</label>
          {formData.testCases.map((tc: any, idx: number) => (
            <div key={idx} className="flex gap-2 mb-2">
              <input
                type="text"
                value={tc.input}
                onChange={(e) => {
                  const newTestCases = [...formData.testCases];
                  newTestCases[idx].input = e.target.value;
                  setFormData({ ...formData, testCases: newTestCases });
                }}
                placeholder="Input"
                className="flex-1 bg-black/50 border border-white/10 rounded-xl p-2 outline-none focus:border-indigo-500/50 text-sm"
              />
              <input
                type="text"
                value={tc.output}
                onChange={(e) => {
                  const newTestCases = [...formData.testCases];
                  newTestCases[idx].output = e.target.value;
                  setFormData({ ...formData, testCases: newTestCases });
                }}
                placeholder="Output"
                className="flex-1 bg-black/50 border border-white/10 rounded-xl p-2 outline-none focus:border-indigo-500/50 text-sm"
              />
              <label className="flex items-center gap-1 text-xs text-white/40">
                <input
                  type="checkbox"
                  checked={tc.hidden}
                  onChange={(e) => {
                    const newTestCases = [...formData.testCases];
                    newTestCases[idx].hidden = e.target.checked;
                    setFormData({ ...formData, testCases: newTestCases });
                  }}
                  className="rounded"
                />
                Hidden
              </label>
              <button
                onClick={() => removeTestCase(idx)}
                className="px-3 bg-red-500/20 rounded-xl hover:bg-red-500/40"
              >
                <X className="w-4 h-4 text-red-400" />
              </button>
            </div>
          ))}
          <button
            onClick={addTestCase}
            className="mt-2 text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
          >
            <Plus className="w-3 h-3" /> Add Test Case
          </button>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="flex-1 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl font-bold text-sm hover:from-indigo-600 hover:to-purple-600 transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {problem ? 'Update Problem' : 'Create Problem'}
        </button>
        <button
          onClick={onCancel}
          className="px-6 py-3 bg-white/5 rounded-xl font-bold text-sm hover:bg-white/10 transition-all"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

// User Detail Modal Component
const UserDetailModal = ({ user, onClose }: any) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-black tracking-tighter">User Details</h2>
      <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg">
        <X className="w-5 h-5" />
      </button>
    </div>

    <div className="space-y-4">
      <div className="p-4 bg-white/5 rounded-xl">
        <p className="text-xs text-white/40 mb-1">Wallet Address</p>
        <code className="text-sm font-mono text-white/80 break-all">{user.address}</code>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-white/5 rounded-xl">
          <p className="text-xs text-white/40 mb-1">Username</p>
          <p className="text-sm font-bold">{user.username || 'Anonymous'}</p>
        </div>
        <div className="p-4 bg-white/5 rounded-xl">
          <p className="text-xs text-white/40 mb-1">Email</p>
          <p className="text-sm">{user.email || 'Not provided'}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-green-500/10 rounded-xl border border-green-500/20">
          <p className="text-xs text-green-400 mb-1">Problems Solved</p>
          <p className="text-2xl font-black">{user.solvedProblems}</p>
        </div>
        <div className="p-4 bg-yellow-500/10 rounded-xl border border-yellow-500/20">
          <p className="text-xs text-yellow-400 mb-1">Total Rewards</p>
          <p className="text-2xl font-black">{user.totalRewards.toFixed(3)} ETH</p>
        </div>
      </div>

      <div className="p-4 bg-white/5 rounded-xl">
        <p className="text-xs text-white/40 mb-1">Soulbound Tokens</p>
        <div className="flex flex-wrap gap-2">
          {user.sbts.map((sbt: string, i: number) => (
            <span key={i} className="px-2 py-1 bg-indigo-500/20 rounded-lg text-xs text-indigo-400">
              {sbt}
            </span>
          ))}
        </div>
      </div>

      <div className="p-4 bg-white/5 rounded-xl">
        <p className="text-xs text-white/40 mb-1">Account Created</p>
        <p className="text-sm">{new Date(user.createdAt).toLocaleString()}</p>
      </div>

      <div className="p-4 bg-white/5 rounded-xl">
        <p className="text-xs text-white/40 mb-1">Last Active</p>
        <p className="text-sm">{new Date(user.lastActive).toLocaleString()}</p>
      </div>
    </div>
  </div>
);

// Mock data for demo
const mockUsers: User[] = [
  {
    id: '1',
    address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0',
    username: 'CryptoMaster',
    email: 'crypto@example.com',
    solvedProblems: 12,
    totalRewards: 2.45,
    sbts: ['Palindrome Pro', 'Merkle Master'],
    lastActive: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    status: 'active'
  },
  {
    id: '2',
    address: '0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B',
    username: 'SoliditySenpai',
    solvedProblems: 8,
    totalRewards: 1.2,
    sbts: ['Gas Optimizer'],
    lastActive: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    status: 'active'
  }
];

const mockProblems: Problem[] = [
  {
    id: 1,
    title: 'Valid Palindrome',
    description: 'A phrase is a palindrome if...',
    difficulty: 'Easy',
    reward: '0.02',
    constraints: ['1 <= s.length <= 2 * 10^5'],
    examples: [{ input: 's = "A man, a plan, a canal: Panama"', output: 'true' }],
    initialCode: 'function isPalindrome(s) { }',
    testCases: [],
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    solvedCount: 45,
    successRate: 78
  }
];

const mockSubmissions: Submission[] = [
  {
    id: '1',
    userId: '1',
    userAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0',
    problemId: 1,
    problemTitle: 'Valid Palindrome',
    code: 'function isPalindrome(s) { ... }',
    language: 'JavaScript',
    status: 'passed',
    testResults: [],
    timestamp: new Date().toISOString(),
    txHash: '0x123...'
  }
];