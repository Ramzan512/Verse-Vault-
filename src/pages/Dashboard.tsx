import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { CryptoKnowledgeChallenge } from '../components/CryptoKnowledgeChallenge';
import { CryptoCoinChallenge } from '../components/CryptoCoinChallenge';
import { Brain, Play, User, CheckCircle, Trophy, Target } from 'lucide-react';
import { VerseLogo } from '../components/VerseLogo';

export const Dashboard = () => {
  const { userProfile } = useAuth();
  const [activeChallenge, setActiveChallenge] = useState<'crypto' | 'coin' | null>(null);

  return (
    <div className="w-full mx-auto pb-12 flex flex-col gap-6 min-w-0 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-display font-bold">Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Welcome back, <span className="text-verse-purple font-medium">{userProfile?.name}</span>
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-verse-purple/10 text-verse-purple rounded-full text-sm font-medium border border-verse-purple/20">
          <CheckCircle className="w-4 h-4" />
          Official Verse Challenge Arena
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeChallenge === 'crypto' && (
          <motion.div key="crypto" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}>
            <CryptoKnowledgeChallenge onBack={() => setActiveChallenge(null)} />
          </motion.div>
        )}
        
        {activeChallenge === 'coin' && (
          <motion.div key="coin" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}>
            <CryptoCoinChallenge onBack={() => setActiveChallenge(null)} />
          </motion.div>
        )}

        {activeChallenge === null && (
          <motion.div key="menu" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="space-y-6">
            
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-[#E0E7FF] via-[#F3E8FF] to-[#FFE4E6] dark:from-[#1E1B4B] dark:via-[#2E1065] dark:to-[#4C1D95] rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden border border-white/50 dark:border-white/10 shadow-sm">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
              <div className="relative z-10 mb-4 bg-white dark:bg-slate-900 rounded-full p-4 shadow-xl shadow-purple-500/20">
                <VerseLogo className="w-16 h-16" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2 relative z-10">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F46E5] to-[#D946EF] dark:from-[#818CF8] dark:to-[#E879F9]">
                  Welcome to the Arena
                </span>
              </h2>
              <p className="text-slate-700 dark:text-slate-300 font-medium relative z-10">Verse Ecosystem Challenge Portal</p>
            </div>

            {/* Challenge Card 1 */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center gap-6 md:gap-8 hover:shadow-md transition-shadow">
              <div className="w-24 h-24 shrink-0 rounded-3xl bg-[#F3E8FF] dark:bg-[#7C3AED]/20 text-[#7C3AED] flex items-center justify-center border border-[#7C3AED]/20">
                <Brain className="w-12 h-12" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold font-sans mb-2 text-slate-900 dark:text-white">Crypto Knowledge Challenge</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4 max-w-xl">
                  Test your understanding of the Verse ecosystem, DeFi, and blockchain fundamentals.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6 md:mb-0 text-xs font-bold uppercase tracking-wider">
                  <span className="px-3 py-1.5 bg-verse-purple/10 text-verse-purple rounded-full">10 Questions</span>
                  <span className="px-3 py-1.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full">15s Timer</span>
                  <span className="px-3 py-1.5 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-full">Medium</span>
                </div>
              </div>
              <div className="shrink-0 w-full md:w-auto">
                <button onClick={() => setActiveChallenge('crypto')} className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-4 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-[#7C3AED]/20 hover:shadow-[#7C3AED]/40 hover:-translate-y-1">
                  <Play className="w-4 h-4 fill-current" />
                  Start Challenge
                </button>
              </div>
            </div>

            {/* Challenge Card 2 */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center gap-6 md:gap-8 hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-[#F5C542]/10 to-transparent pointer-events-none"></div>
              <div className="w-24 h-24 shrink-0 rounded-3xl bg-[#FEF3C7] dark:bg-[#F5C542]/20 text-[#F5C542] flex items-center justify-center border border-[#F5C542]/30 relative z-10">
                <div className="flex gap-1 relative">
                  <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-xs absolute -left-4 -top-2 border-2 border-white dark:border-slate-900">E</div>
                  <div className="w-10 h-10 rounded-full bg-[#F5C542] text-white flex items-center justify-center font-bold relative z-10 border-2 border-white dark:border-slate-900">V</div>
                  <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xs absolute -right-4 -bottom-2 border-2 border-white dark:border-slate-900">B</div>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left relative z-10">
                <h3 className="text-2xl font-bold font-sans mb-2 text-slate-900 dark:text-white">Crypto Coin Recognition Challenge</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4 max-w-xl">
                  Identify the correct cryptocurrency logo from 6 options. Think carefully!
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6 md:mb-0 text-xs font-bold uppercase tracking-wider">
                  <span className="px-3 py-1.5 bg-[#F5C542]/10 text-[#D97706] dark:text-[#FCD34D] rounded-full">8 Questions</span>
                  <span className="px-3 py-1.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full">15s Timer</span>
                  <span className="px-3 py-1.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-full">Hard</span>
                </div>
              </div>
              <div className="shrink-0 w-full md:w-auto relative z-10">
                <button onClick={() => setActiveChallenge('coin')} className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-4 bg-[#F5C542] hover:bg-[#F59E0B] text-slate-900 rounded-2xl font-bold text-sm transition-all shadow-lg shadow-[#F5C542]/20 hover:shadow-[#F5C542]/40 hover:-translate-y-1">
                  <Play className="w-4 h-4 fill-current" />
                  Start Challenge
                </button>
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
              
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#4F46E5] text-white flex items-center justify-center text-2xl font-bold">
                  {userProfile?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    {userProfile?.name} 
                    <span className="text-[10px] bg-verse-purple/10 text-verse-purple px-2 py-1 rounded-full uppercase tracking-wider">Arena Player</span>
                  </h3>
                  <div className="flex gap-4 mt-2 text-sm text-slate-500">
                    <span className="flex items-center gap-1"><User className="w-4 h-4" /> Member Since {userProfile?.createdAt ? new Date(userProfile.createdAt).toLocaleDateString() : 'Unknown'}</span>
                    <span className="flex items-center gap-1 text-emerald-500"><CheckCircle className="w-4 h-4" /> Verified</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 max-w-md w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 flex justify-between items-center border border-slate-100 dark:border-slate-800">
                <div className="flex flex-col items-center gap-2 w-1/3">
                  <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                    <Target className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">0</span>
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold text-center">Challenges Taken</span>
                </div>
                <div className="w-px h-12 bg-slate-200 dark:bg-slate-700"></div>
                <div className="flex flex-col items-center gap-2 w-1/3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">0</span>
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold text-center">Correct Answers</span>
                </div>
                <div className="w-px h-12 bg-slate-200 dark:bg-slate-700"></div>
                <div className="flex flex-col items-center gap-2 w-1/3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">0%</span>
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold text-center">Best Accuracy</span>
                </div>
              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};


