import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Coins, 
  Award, 
  Zap, 
  Code2, 
  Link as LinkIcon,
  Wallet,
  Trophy,
  Rocket,
  Star,
  CheckCircle,
  ExternalLink,
  Github,
  Twitter,
  BookOpen,
  Video,
  MessageCircle,
  DollarSign,
  Clock,
  Users,
  TrendingUp,
  Lock,
  Unlock,
  Sparkles,
  Brain,
  Target,
  Globe
} from 'lucide-react';
import { cn } from '../lib/utils';

export const TrendingEvent = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'developers' | 'companies' | 'faq'>('overview');

  const steps = [
    {
      title: "Connect Wallet",
      icon: Wallet,
      color: "from-purple-500 to-pink-500",
      desc: "Connect your MetaMask or Web3 wallet to the platform. Your wallet address will receive rewards and mint Soulbound tokens for each solved challenge.",
      tips: ["Supported: MetaMask, WalletConnect, Coinbase Wallet", "Network: Ethereum, Polygon, Arbitrum, Base", "Gas fees are covered by the platform"]
    },
    {
      title: "Browse & Select",
      icon: Target,
      color: "from-blue-500 to-cyan-500",
      desc: "Explore challenges across various difficulty levels - from Easy (0.02 ETH) to Expert (5+ ETH). Each problem includes description, constraints, and example test cases.",
      tips: ["Filter by difficulty, reward amount, or popularity", "Check trending challenges with highest rewards", "View solution stats and success rates"]
    },
    {
      title: "Write Solution",
      icon: Code2,
      color: "from-green-500 to-emerald-500",
      desc: "Use our multi-language editor supporting JavaScript, Python, Java, C++, and more. Write efficient algorithms that pass all test cases.",
      tips: ["7+ programming languages supported", "Real-time syntax highlighting", "Auto-save functionality", "Built-in code formatter"]
    },
    {
      title: "Test & Verify",
      icon: Shield,
      color: "from-orange-500 to-red-500",
      desc: "Run your solution against visible test cases. Once passing, submit for final verification against hidden test cases through our zk-Oracle.",
      tips: ["Instant test results with execution time", "Debug with console.log", "Hidden test cases ensure correctness"]
    },
    {
      title: "Get Rewarded",
      icon: Coins,
      color: "from-yellow-500 to-amber-500",
      desc: "Upon successful verification, ETH rewards are instantly transferred to your wallet. Your achievement is minted as a Soulbound NFT.",
      tips: ["Instant payouts via smart contracts", "No withdrawal fees", "Soulbound NFTs are non-transferable proof of skill"]
    },
    {
      title: "Build Reputation",
      icon: Trophy,
      color: "from-indigo-500 to-purple-500",
      desc: "Every solved problem adds to your on-chain resume. Higher rankings unlock exclusive challenges, higher rewards, and recognition.",
      tips: ["Global leaderboard ranking", "Unlock platinum tier challenges", "Featured on top solvers list"]
    }
  ];

  const developerBenefits = [
    { icon: DollarSign, title: "Earn Crypto", desc: "Get paid in ETH for every solved challenge. Rewards range from 0.02 ETH to 5+ ETH." },
    { icon: Award, title: "Soulbound NFTs", desc: "Build a permanent, verifiable record of your skills that can't be transferred or faked." },
    { icon: Rocket, title: "Career Opportunities", desc: "Top solvers get featured to partner companies looking for verified talent." },
    { icon: Globe, title: "Global Recognition", desc: "Your credentials are verifiable on-chain by anyone, anywhere in the world." },
    { icon: TrendingUp, title: "Skill Growth", desc: "Practice real-world problems and learn from community solutions." },
    { icon: Users, title: "Community", desc: "Join Discord community, discuss solutions, and collaborate with other developers." }
  ];

  const companyBenefits = [
    { icon: Target, title: "Verified Talent", desc: "Access a pool of developers with on-chain verified skills, no fake credentials." },
    { icon: Clock, title: "Reduce Hiring Time", desc: "Skip technical screenings - candidates already proved their abilities." },
    { icon: DollarSign, title: "Cost Effective", desc: "Pay only for verified results. Sponsor challenges with specific requirements." },
    { icon: Shield, title: "Quality Assurance", desc: "Every solved challenge is verified through our rigorous testing system." }
  ];

  const faqs = [
    {
      q: "What happens if my solution doesn't pass all tests?",
      a: "You won't receive the reward, but you can try again as many times as you want. Use the test results to debug and improve your solution."
    },
    {
      q: "Are the rewards real ETH?",
      a: "Yes! When you solve a challenge on mainnet, real ETH is transferred to your wallet. On testnets, we provide test ETH for practice."
    },
    {
      q: "Can I use any programming language?",
      a: "Currently we support JavaScript, TypeScript, Python, Java, C++, C, and Go. More languages coming soon!"
    },
    {
      q: "How are solutions verified?",
      a: "Your code runs against both visible and hidden test cases. Hidden test cases prevent hardcoding and ensure your solution is truly correct."
    },
    {
      q: "What are Soulbound Tokens?",
      a: "Soulbound Tokens (SBTs) are non-transferable NFTs that prove you solved a specific challenge. They form your on-chain resume."
    },
    {
      q: "Do I need to pay gas fees?",
      a: "Gas fees for reward distribution are covered by the platform. You only pay gas for connecting your wallet (minimal cost)."
    }
  ];

  const stats = [
    { value: "2.5K+", label: "Active Developers", icon: Users },
    { value: "420+", label: "ETH Rewarded", icon: Coins },
    { value: "98%", label: "Success Rate", icon: CheckCircle },
    { value: "0.1s", label: "Avg Verification", icon: Zap }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-pink-500/10" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/30 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/30 rounded-full blur-[100px]" />
        
        <div className="max-w-7xl mx-auto px-4 py-20 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">Platform Guide v2.0</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9] mb-6"
          >
            Master the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Code Arena
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-xl font-medium max-w-2xl mx-auto"
          >
            Your complete guide to earning crypto rewards, building on-chain credentials, 
            and joining the world's first trustless coding platform.
          </motion.p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 bg-white/[0.02] border border-white/10 rounded-2xl"
            >
              <stat.icon className="w-6 h-6 text-indigo-400 mx-auto mb-3" />
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-xs text-white/40 font-bold uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* How It Works Section */}
      <div className="max-w-7xl mx-auto px-4 mb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
            How It{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Works
            </span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto">
            Six simple steps to start earning and building your on-chain reputation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative p-6 bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 rounded-2xl hover:border-indigo-500/30 transition-all"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`} />
              
              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${step.color} p-2.5 mb-4`}>
                  <step.icon className="w-full h-full text-white" />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl font-black text-white/10">0{i + 1}</span>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                </div>
                <p className="text-white/40 text-sm leading-relaxed mb-4">{step.desc}</p>
                <div className="space-y-1">
                  {step.tips.map((tip, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-white/30">
                      <CheckCircle className="w-3 h-3 text-indigo-400" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Role Tabs */}
      <div className="max-w-7xl mx-auto px-4 mb-32">
        <div className="flex justify-center gap-4 mb-12">
          {[
            { id: 'overview', label: 'Overview', icon: Globe },
            { id: 'developers', label: 'For Developers', icon: Code2 },
            { id: 'companies', label: 'For Companies', icon: Building },
            { id: 'faq', label: 'FAQ', icon: MessageCircle }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all",
                activeTab === tab.id
                  ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/20"
                  : "bg-white/5 text-white/40 hover:bg-white/10"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 rounded-3xl p-8"
            >
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-indigo-400" />
                    Real-World Impact
                  </h3>
                  <p className="text-white/60 leading-relaxed mb-6">
                    "CodeProof changed how I approach technical interviews. The challenges 
                    are exactly what FAANG companies ask, and the on-chain credentials 
                    helped me land my dream job at a top Web3 company."
                  </p>
                  <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                      <span className="text-white font-bold">JD</span>
                    </div>
                    <div>
                      <p className="font-bold text-sm">Jane Doe</p>
                      <p className="text-xs text-white/40">Senior Blockchain Engineer • Solved 24 challenges</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <Building className="w-6 h-6 text-indigo-400" />
                    Enterprise Adoption
                  </h3>
                  <p className="text-white/60 leading-relaxed mb-6">
                    "We've reduced our technical screening time by 80% using CodeProof. 
                    The verified credentials give us confidence in candidates' abilities 
                    before the first interview."
                  </p>
                  <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                      <span className="text-white font-bold">TC</span>
                    </div>
                    <div>
                      <p className="font-bold text-sm">TechCorp Inc.</p>
                      <p className="text-xs text-white/40">Enterprise Partner • 50+ hires placed</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'developers' && (
            <motion.div
              key="developers"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {developerBenefits.map((benefit, i) => (
                <div key={i} className="p-6 bg-white/[0.02] border border-white/10 rounded-2xl hover:border-indigo-500/30 transition-all">
                  <benefit.icon className="w-8 h-8 text-indigo-400 mb-4" />
                  <h4 className="text-lg font-bold mb-2">{benefit.title}</h4>
                  <p className="text-white/40 text-sm">{benefit.desc}</p>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'companies' && (
            <motion.div
              key="companies"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {companyBenefits.map((benefit, i) => (
                <div key={i} className="p-6 bg-white/[0.02] border border-white/10 rounded-2xl hover:border-indigo-500/30 transition-all">
                  <benefit.icon className="w-8 h-8 text-indigo-400 mb-4" />
                  <h4 className="text-lg font-bold mb-2">{benefit.title}</h4>
                  <p className="text-white/40 text-sm">{benefit.desc}</p>
                </div>
              ))}
              <div className="md:col-span-2 p-8 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl text-center">
                <h4 className="text-xl font-bold mb-3">Ready to sponsor challenges?</h4>
                <p className="text-white/60 mb-6">Contact our enterprise team to create custom bounties and access verified talent</p>
                <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl font-bold text-sm">
                  Contact Sales
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'faq' && (
            <motion.div
              key="faq"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {faqs.map((faq, i) => (
                <div key={i} className="p-6 bg-white/[0.02] border border-white/10 rounded-2xl">
                  <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-indigo-400" />
                    {faq.q}
                  </h4>
                  <p className="text-white/40 text-sm">{faq.a}</p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Soulbound Credentials Section */}
      <div className="max-w-7xl mx-auto px-4 mb-32">
        <div className="relative p-12 rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-600/20 via-purple-600/10 to-pink-600/20 border border-indigo-500/30">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px]" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-8 h-8 text-indigo-400" />
                <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase">
                  Soulbound Credentials
                </h2>
              </div>
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                Every challenge you solve mints a permanent, non-transferable NFT that proves 
                your skills on-chain. Build a verifiable reputation that follows you anywhere.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Bronze • 5+ solves', 'Silver • 15+ solves', 'Gold • 30+ solves', 'Platinum • 50+ solves'].map(tier => (
                  <div key={tier} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-black uppercase tracking-wider">
                    {tier}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="w-48 h-48 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full flex items-center justify-center border-2 border-indigo-500/30">
                <Shield className="w-24 h-24 text-indigo-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-12 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-3xl border border-indigo-500/20"
        >
          <Rocket className="w-12 h-12 text-indigo-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
            Join thousands of developers already earning rewards and building their on-chain reputation
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button 
              onClick={() => window.location.href = '/challenges'}
              className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl font-black text-sm uppercase tracking-wider hover:from-indigo-600 hover:to-purple-600 transition-all"
            >
              Browse Challenges
            </button>
            <button 
              onClick={() => window.open('https://discord.gg/codeproof', '_blank')}
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-black text-sm uppercase tracking-wider hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Join Discord
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// Missing icon component
const Building = (props: any) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
    <line x1="8" y1="7" x2="16" y2="7" />
    <line x1="8" y1="11" x2="16" y2="11" />
    <line x1="8" y1="15" x2="12" y2="15" />
  </svg>
);