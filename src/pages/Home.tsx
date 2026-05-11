import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Trophy, 
  Cpu, 
  Zap, 
  ArrowRight, 
  Github, 
  Sparkles, 
  Code2, 
  BadgeCheck,
  Clock,
  Users,
  Globe,
  Wallet,
  Target,
  Award,
  ChevronRight,
  Star,
  Lock,
  Coins,
  Network
} from 'lucide-react';

export const Home = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="space-y-32 py-20 overflow-hidden">
      {/* Hero Section */}
      <motion.section 
        className="relative"
        style={{ opacity, scale }}
      >
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-indigo-500/20 via-purple-500/10 to-transparent blur-[120px] -z-10" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-[100px] -z-10" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-5xl mx-auto text-center px-4 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-xs font-black uppercase tracking-[0.2em] backdrop-blur-sm"
          >
            <Zap className="w-3.5 h-3.5" />
            Decentralized Proof-of-Skill v2.0
            <span className="w-1 h-1 rounded-full bg-indigo-400" />
            <Sparkles className="w-3.5 h-3.5" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] uppercase"
          >
            Code is <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-indigo-400">Proof</span>.<br />
            Skill is <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Wealth</span>.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-xl md:text-2xl font-medium max-w-2xl mx-auto leading-relaxed"
          >
            The ultimate meritocracy for developers. Solve complex algorithms, 
            receive real-time validation from our zk-Oracle, and earn 
            instant crypto bounties.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-6 pt-10"
          >
            <Link 
              to="/challenges"
              className="group px-10 py-5 bg-gradient-to-r from-white to-indigo-100 text-black font-black uppercase tracking-widest rounded-2xl hover:shadow-2xl hover:shadow-indigo-500/30 transition-all active:scale-95 flex items-center gap-3"
            >
              Start Coding
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/instructions"
              className="px-10 py-5 bg-white/5 backdrop-blur-sm border border-white/10 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all"
            >
              How it works
            </Link>
          </motion.div>

          {/* Trust Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-8 pt-16"
          >
            {[
              { icon: ShieldCheck, text: "Audited", color: "text-emerald-400" },
              { icon: Lock, text: "Battle-tested", color: "text-blue-400" },
              { icon: Network, text: "Multichain", color: "text-purple-400" }
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-2 text-white/30 text-sm font-medium">
                <badge.icon className={`w-4 h-4 ${badge.color}`} />
                <span>{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Challenges Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold mb-4"
          >
            <Target className="w-3 h-3" />
            Active Bounties
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black tracking-tighter uppercase"
          >
            Trending <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Challenges</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Zero-Knowledge Proof Implementation",
              difficulty: "Expert",
              reward: "25 ETH",
              participants: 47,
              timeLeft: "14 days",
              tags: ["ZK", "Cryptography"],
              gradient: "from-purple-500/20 to-pink-500/20"
            },
            {
              title: "MEV Bot Optimization | Challenge on Map based routes",
              difficulty: "Advanced",
              reward: "12 ETH",
              participants: 128,
              timeLeft: "7 days",
              tags: ["DeFi", "MEV"],
              gradient: "from-blue-500/20 to-cyan-500/20"
            },
            {
              title: "Cross-chain Bridge Aggregator | Linked List, Graph",
              difficulty: "Intermediate",
              reward: "8 ETH",
              participants: 93,
              timeLeft: "21 days",
              tags: ["Bridge", "MultiChain"],
              gradient: "from-emerald-500/20 to-teal-500/20"
            }
          ].map((challenge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative p-6 rounded-2xl bg-gradient-to-br ${challenge.gradient} border border-white/10 backdrop-blur-sm overflow-hidden group cursor-pointer`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
              <div className="relative z-10 space-y-4">
                <div className="flex justify-between items-start">
                  <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-bold uppercase">
                    {challenge.difficulty}
                  </span>
                  <span className="text-2xl font-black text-indigo-400">{challenge.reward}</span>
                </div>
                <h3 className="text-xl font-bold leading-tight">{challenge.title}</h3>
                <div className="flex gap-2">
                  {challenge.tags.map((tag, idx) => (
                    <span key={idx} className="text-xs text-white/40">#{tag}</span>
                  ))}
                </div>
                <div className="flex justify-between items-center text-sm text-white/40 pt-4">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {challenge.participants}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {challenge.timeLeft}
                  </div>
                </div>
                <button className="w-full mt-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-sm font-bold flex items-center justify-center gap-2 group">
                  View Challenge
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link 
            to="/challenges"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors font-medium"
          >
            View all challenges
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Social Proof / Stats */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: ShieldCheck, label: "Verified Claims", value: "12,400+", desc: "Soulbound tokens issued to top developers globally.", trend: "+23% this month", color: "from-indigo-400 to-purple-400" },
            { icon: Trophy, label: "Total Bounties", value: "420.5 ETH", desc: "Distributed automatically via smart contract oracles.", trend: "~$850k USD", color: "from-yellow-400 to-orange-400" },
            { icon: Cpu, label: "L2 Protocol", value: "0.1s", desc: "Near-instant verification through our custom execution layer.", trend: "Finality in < 1s", color: "from-cyan-400 to-blue-400" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="p-8 bg-white/[0.03] border border-white/5 rounded-3xl space-y-4 hover:border-white/10 hover:bg-white/[0.05] transition-all"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} p-2.5`}>
                <stat.icon className="w-full h-full text-white" />
              </div>
              <div className="space-y-1">
                <h3 className="text-4xl font-black tracking-tight">{stat.value}</h3>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">{stat.label}</p>
              </div>
              <p className="text-sm text-white/40 font-medium leading-relaxed">{stat.desc}</p>
              <div className="pt-2 text-xs text-emerald-400 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {stat.trend}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold mb-4"
          >
            <Code2 className="w-3 h-3" />
            Simple Process
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black tracking-tighter uppercase"
          >
            How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Works</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Connect Wallet", desc: "Sign in with your Web3 wallet to start earning reputation.", icon: Wallet },
            { step: "02", title: "Choose Challenge", desc: "Browse through algorithmic bounties and select your skill level.", icon: Target },
            { step: "03", title: "Submit Solution", desc: "Write, test, and submit your code for verification.", icon: Code2 },
            { step: "04", title: "Get Rewarded", desc: "Earn instant crypto rewards and soulbound NFTs.", icon: Coins }
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 text-center"
            >
              <div className="absolute -top-1 left-6 text-6xl font-black p-2 text-white/5">{step.step}</div>
              <div className="relative z-10 space-y-3">
                <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-sm text-white/40">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold mb-4"
            >
              <Award className="w-3 h-3" />
              Top Performers
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black tracking-tighter uppercase"
            >
              Leaderboard
            </motion.h2>
          </div>
          <Link to="/leaderboard" className="text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-2">
            View full leaderboard
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden"
        >
          {[
            { rank: 1, name: "0xAlex_Coder", score: 2847, reward: "142 ETH", avatar: "🚀" },
            { rank: 2, name: "zkMaster", score: 2762, reward: "98 ETH", avatar: "⚡" },
            { rank: 3, name: "RustWizard", score: 2654, reward: "76 ETH", avatar: "🦀" },
            { rank: 4, name: "SoliditySenpai", score: 2591, reward: "54 ETH", avatar: "⛓️" },
            { rank: 5, name: "HashBreaker", score: 2483, reward: "42 ETH", avatar: "🔓" }
          ].map((user, i) => (
            <div key={i} className={`flex items-center justify-between p-4 ${i !== 4 ? 'border-b border-white/5' : ''} hover:bg-white/5 transition-colors`}>
              <div className="flex items-center gap-4">
                <span className={`text-2xl font-black w-12 ${user.rank === 1 ? 'text-yellow-400' : user.rank === 2 ? 'text-gray-400' : user.rank === 3 ? 'text-amber-600' : 'text-white/20'}`}>
                  #{user.rank}
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-xl">
                    {user.avatar}
                  </div>
                  <div>
                    <p className="font-bold">{user.name}</p>
                    <p className="text-xs text-white/40">{user.score} points</p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-indigo-400">{user.reward}</p>
                <p className="text-xs text-white/40">earned</p>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold mb-4"
          >
            <Star className="w-3 h-3" />
            Community Voices
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black tracking-tighter uppercase"
          >
            What Developers <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Say</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { name: "Sarah Chen", handle: "@zkSailor", text: "This platform changed how I think about developer credentials. No more gatekeeping - just pure skill and reward.", reward: "32 ETH earned" },
            { name: "Marcus Rodriguez", handle: "@0xMARC", text: "The zero-knowledge verification is mind-blowing. Submitted my solution and got paid within seconds.", reward: "Top 10 leaderboard" }
          ].map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl">
                  {testimonial.name[0]}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div>
                      <p className="font-bold">{testimonial.name}</p>
                      <p className="text-xs text-white/40">{testimonial.handle}</p>
                    </div>
                    <BadgeCheck className="w-5 h-5 text-indigo-400" />
                  </div>
                  <p className="mt-3 text-white/60 text-sm leading-relaxed">"{testimonial.text}"</p>
                  <p className="mt-3 text-xs text-indigo-400">{testimonial.reward}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Ecosystem Partners */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/40 text-sm font-bold uppercase tracking-[0.2em]"
          >
            Trusted by leading protocols
          </motion.p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-40">
          {["Ethereum", "Polygon", "Arbitrum", "Optimism", "Base", "zkSync"].map((partner, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-xl font-bold tracking-tighter text-white/60 hover:text-white/80 transition-colors"
            >
              {partner}
            </motion.span>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-4 pb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative p-12 md:p-20 rounded-[3rem] overflow-hidden text-center space-y-8"
          style={{
            background: "linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.1))",
            border: "1px solid rgba(255, 255, 255, 0.05)"
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent)] opacity-50" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/30 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/30 rounded-full blur-[100px]" />
          
          <div className="relative z-10 space-y-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center"
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">
              Ready to prove <br />
              your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">worth</span>?
            </h2>
            <p className="text-indigo-100/60 text-lg font-medium max-w-xl mx-auto">
              Connect your wallet, pick a bounty, and let the code do the talking. 
              No resumes, just pure execution.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link 
                to="/challenges"
                className="px-8 py-4 bg-white text-black font-black uppercase tracking-[0.1em] rounded-xl hover:bg-white/90 transition-all shadow-2xl shadow-white/20 flex items-center gap-2"
              >
                Start Building
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                to="/docs"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-black uppercase tracking-[0.1em] rounded-xl hover:bg-white/20 transition-all flex items-center gap-2"
              >
                Read Docs
                <Github className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

// Helper component for the trending up icon
const TrendingUp = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);