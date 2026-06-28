import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, User, Settings, LogOut, Send, X as XIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import toast from 'react-hot-toast';
import { cn } from '../lib/utils';

export const Sidebar = () => {
  const location = useLocation();
  const { userProfile } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error('Failed to log out');
    }
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: User, label: 'Profile', path: '/profile' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="fixed left-0 top-16 w-64 h-[calc(100vh-4rem)] bg-[#F8FAFC] border-r border-slate-200 dark:border-slate-800 dark:bg-slate-900 hidden md:flex flex-col z-40 overflow-y-auto font-sans">
      
      {/* Navigation */}
      <div className="p-4 pt-6">
        <div className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all",
                location.pathname === item.path
                  ? "bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#7C3AED]/20 shadow-sm"
                  : "text-slate-600 hover:bg-white hover:shadow-sm dark:hover:bg-slate-800 dark:text-slate-400"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="px-8 my-2">
        <div className="w-full h-px bg-slate-200 dark:bg-slate-800"></div>
      </div>

      {/* Community */}
      <div className="p-4 pt-2">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-4">
          COMMUNITY
        </p>
        <div className="space-y-1">
          <a href="https://t.me/GetVerse" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-2 group rounded-2xl hover:bg-white hover:shadow-sm transition-all dark:hover:bg-slate-800">
            <div className="w-10 h-10 rounded-full bg-[#2AABEE]/10 text-[#2AABEE] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Send className="w-5 h-5 ml-[-2px]" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#2AABEE] transition-colors">Join Telegram</p>
              <p className="text-xs text-slate-500 font-medium">Stay updated</p>
            </div>
          </a>

          <a href="https://x.com/VerseEcosystem" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-2 group rounded-2xl hover:bg-white hover:shadow-sm transition-all dark:hover:bg-slate-800">
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <XIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">Follow on X</p>
              <p className="text-xs text-slate-500 font-medium">Latest news</p>
            </div>
          </a>
        </div>
      </div>

      {/* Profile snippet at bottom */}
      <div className="p-4 mt-auto">
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-4 flex items-center gap-3 border border-slate-200 dark:border-slate-800 shadow-sm relative group cursor-pointer hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#7C3AED] flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-inner">
            {userProfile?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{userProfile?.name}</p>
            <p className="text-xs text-slate-500 truncate">{userProfile?.email}</p>
          </div>
          <div className="absolute right-0 top-full mt-2 w-full bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all p-1 z-50">
             <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full mt-2 flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>

    </aside>
  );
};
