import React from "react";
import { useAuth } from "../context/AuthContext";
import { LogOut, User, Mail, Database, Clock, LayoutDashboard, Settings, UserCircle, Bell } from "lucide-react";
import { motion } from "framer-motion";

const Dashboard = () => {
  const { user, logout } = useAuth();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans">
      <nav className="border-b border-white/5 bg-[#09090b]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/vimage.png" alt="App Icon" className="h-8 w-8 rounded-lg object-cover shadow-lg shadow-purple-500/20" />
            <span className="font-bold text-lg tracking-tight">My Dashboard</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-zinc-400 hover:text-white transition-colors">
              <Bell size={20} />
            </button>
            <div className="h-8 w-px bg-white/10" />
            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-lg bg-zinc-800/50 px-4 py-2 text-sm font-medium border border-white/5 transition-all hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/20"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <motion.div variants={item}>
              <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                User Dashboard
              </h1>
              <p className="mt-2 text-zinc-400">Welcome back to your workspace</p>
            </motion.div>
            
            <motion.div variants={item} className="flex gap-3">
              <div className="flex items-center gap-2 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-xl px-4 py-2">
                <Clock className="text-purple-400" size={16} />
                <span className="text-sm font-medium text-zinc-300">Session TTL: 24h</span>
              </div>
            </motion.div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div variants={item} className="lg:col-span-1">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-xl overflow-hidden relative">
                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-purple-500/10 blur-[40px]" />
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="relative">
                    <img
                      src={user?.photoURL || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"}
                      alt={user?.name}
                      className="h-24 w-24 rounded-2xl border-2 border-white/10 object-cover shadow-2xl transition-transform hover:scale-105 duration-300"
                    />
                    <div className="absolute -bottom-2 -right-2 h-6 w-6 rounded-full bg-green-500 border-4 border-[#09090b]" title="Online" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{user?.name}</h3>
                  <p className="text-zinc-400 text-sm">{user?.email}</p>
                  
                  <div className="mt-6 w-full pt-6 border-t border-white/5 space-y-4 text-left">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="h-8 w-8 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400">
                        <UserCircle size={18} />
                      </div>
                      <div>
                        <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider">Account ID</p>
                        <p className="font-mono text-[10px] text-zinc-300">{user?.uid}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div variants={item} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 border border-blue-500/20">
                    <Database size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold">Local Storage</h4>
                    <p className="text-xs text-zinc-400 mt-1">Stored Session Data</p>
                  </div>
                </div>
                <div className="mt-4 bg-[#0d0d12] rounded-xl p-4 border border-white/5">
                   <pre className="text-[10px] text-zinc-400 overflow-x-auto">
                     {JSON.stringify(user, null, 2)}
                   </pre>
                </div>
              </motion.div>

              <motion.div variants={item} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                 <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 border border-green-500/20">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold">Authentication</h4>
                    <p className="text-xs text-zinc-400 mt-1">Google Provider (Firebase)</p>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-500">Status</span>
                    <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 border border-green-500/20 text-xs font-medium uppercase">Active</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-500">Session TTL</span>
                    <span className="text-zinc-300 font-medium">Expires in 23h 59m</span>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={item} className="md:col-span-2 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400 border border-orange-500/20">
                    <Settings size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold">Account Settings</h4>
                    <p className="text-xs text-zinc-400 mt-1">Manage your profile and preferences</p>
                  </div>
                </div>
                <button className="px-5 py-2 rounded-lg bg-zinc-100 text-zinc-900 text-sm font-semibold hover:bg-white transition-colors">
                  Edit Profile
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

const ShieldCheck = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export default Dashboard;
