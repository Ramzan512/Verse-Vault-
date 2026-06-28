import React from 'react';
import { Link } from 'react-router-dom';
import { LogIn, UserPlus, Send, X, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { VerseLogo } from '../components/VerseLogo';

export const Home = () => {
  const { currentUser } = useAuth();

  return (
    <div className="min-h-screen pt-16 flex flex-col bg-slate-50 dark:bg-slate-900 font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden flex-1 flex flex-col items-center justify-center pt-8 pb-12">
        
        {/* Subtle background gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-verse-blue/10 via-verse-purple/10 to-transparent rounded-full blur-[80px] -z-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto flex flex-col items-center w-full"
          >
            <div className="mb-6 relative">
               <div className="absolute inset-0 bg-gradient-to-br from-verse-blue/20 to-verse-purple/20 rounded-full blur-2xl" />
               <VerseLogo className="w-28 h-28 md:w-36 md:h-36 relative z-10 drop-shadow-xl" />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-yellow-500">
                VerseVault<br className="hidden md:block" /> Challenge Arena
              </span>
            </h1>
            <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed max-w-lg mx-auto">
              Login, compete, solve challenges, <br className="hidden sm:block" />and test your crypto knowledge.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16">
              {currentUser ? (
                <Link
                  to="/dashboard"
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-3.5 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold transition-all shadow-lg shadow-[#7C3AED]/20 hover:shadow-[#7C3AED]/40"
                >
                  <LogIn className="w-5 h-5" />
                  <span>DASHBOARD</span>
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-3.5 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold transition-all shadow-lg shadow-[#7C3AED]/20 hover:shadow-[#7C3AED]/40 uppercase tracking-wide text-sm"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>LOGIN</span>
                  </Link>
                  <Link
                    to="/register"
                    className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-3.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 font-semibold transition-all shadow-sm uppercase tracking-wide text-sm"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>REGISTER</span>
                  </Link>
                </>
              )}
            </div>

            {/* Social Links directly below buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl mx-auto">
              {/* Telegram Card */}
              <motion.a
                href="https://t.me/GetVerse"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                className="group relative bg-white dark:bg-slate-800 rounded-[24px] border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center p-6 overflow-hidden"
              >
                <div className="w-14 h-14 rounded-full bg-[#2AABEE]/10 text-[#2AABEE] flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                  <Send className="w-6 h-6 ml-[-2px]" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Join Verse Telegram</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Official community chat</p>
                
                <div className="w-full h-px bg-slate-100 dark:bg-slate-700 mb-4" />
                <div className="flex items-center text-[#2AABEE] font-medium text-sm group-hover:text-[#1e8bc2] transition-colors">
                  t.me/GetVerse <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </motion.a>

              {/* X Card */}
              <motion.a
                href="https://x.com/VerseEcosystem"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                className="group relative bg-white dark:bg-slate-800 rounded-[24px] border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center p-6 overflow-hidden"
              >
                <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                  <X className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Follow Verse on X</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Latest news and updates</p>
                
                <div className="w-full h-px bg-slate-100 dark:bg-slate-700 mb-4" />
                <div className="flex items-center text-[#7C3AED] font-medium text-sm group-hover:text-[#6D28D9] transition-colors">
                  x.com/VerseEcosystem <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </motion.a>
            </div>

          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="shrink-0 py-6 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            
            <div className="flex flex-col text-center md:text-left">
              <p className="text-slate-500 dark:text-slate-400 text-xs mb-1">© 2026 VerseVault Challenge Arena.</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs">All rights reserved.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Powered by</span>
              <div className="font-bold text-sm tracking-widest mb-1">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#3B82F6]">VERSE </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5C542] to-[#F59E0B]">ECOSYSTEM</span>
              </div>
              <span className="text-[10px] text-slate-400">Building the future of Web3</span>
            </div>
            
            <div className="flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
              <Link to="/login" className="hover:text-[#7C3AED] transition-colors">Login</Link>
              <Link to="/register" className="hover:text-[#7C3AED] transition-colors">Register</Link>
              <Link to="/dashboard" className="hover:text-[#7C3AED] transition-colors">Dashboard</Link>
            </div>

          </div>
        </div>
      </footer>
    </div>
  );
};

