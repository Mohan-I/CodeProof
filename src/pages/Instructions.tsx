import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Coins, Award, Zap, Code2, Link as LinkIcon } from 'lucide-react';

export const Instructions = () => {
  const steps = [
    {
      title: "Connect Wallet",
      icon: Shield,
      desc: "Connect your Metamask wallet to Sepolia or our L2 simulation layer. This address will receive your rewards and Soulbound tokens."
    },
    {
      title: "Pick a Bounty",
      icon: Zap,
      desc: "Browse our list of algorithmic challenges. We offer tiered difficulty from Easy to expert, each with a corresponding ETH reward."
    },
    {
      title: "Write & Verify",
      icon: Code2,
      desc: "Implement your solution in the browser editor. Once ready, hit 'Submit'. Our zk-Oracle will execute your code against hidden test cases."
    },
    {
      title: "Instant Settlement",
      icon: Coins,
      desc: "If your solution passes, the smart contract automatically releases funds to your address and issues a verifiable badge."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-20 space-y-24">
      <div className="space-y-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em]">
          User Documentation
        </div>
        <h1 className="text-6xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9]">
          Platform <span className="text-indigo-500">Guide</span>
        </h1>
        <p className="text-white/40 text-xl font-medium max-w-2xl mx-auto">
          Welcome to the world's first trustless coding arena. Follow these steps 
          to start earning for your skills.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {steps.map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex gap-8 group"
          >
            <div className="flex-shrink-0 w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
              <step.icon className="w-8 h-8" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-black tracking-tight uppercase">0{i + 1}. {step.title}</h3>
              <p className="text-white/40 font-medium leading-relaxed">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-12 bg-white/[0.03] border border-white/5 rounded-3xl space-y-8">
        <div className="flex items-center gap-4">
          <Award className="w-8 h-8 text-indigo-500" />
          <h2 className="text-3xl font-black tracking-tighter uppercase">Soulbound Credentials</h2>
        </div>
        <p className="text-white/40 text-lg font-medium leading-relaxed">
          Every challenge you solve issues a Soulbound Token (SBT) representing 
          your proficiency. These tokens are non-transferable and serve as part 
          of your on-chain resume within the CodeProof ecosystem. The more you solve, 
          the higher your reputation grows.
        </p>
        <div className="flex flex-wrap gap-4">
          {['Bronze', 'Silver', 'Gold', 'Platinum'].map(tier => (
            <div key={tier} className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-black uppercase tracking-widest text-white/60">
              {tier} Grade
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
