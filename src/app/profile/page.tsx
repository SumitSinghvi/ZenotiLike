"use client";

import { useEffect, useState } from "react";
import { User, CreditCard, Bell, HelpCircle, LogOut, Moon, Sun, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import Link from "next/link";
import Image from "next/image";

export default function ProfilePage() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDarkMode = theme === 'dark';

  const handleThemeToggle = () => {
    setTheme(isDarkMode ? 'light' : 'dark');
  };

  const handleLogout = () => {
    toast.success("Logged out successfully");
  };

  return (
    <main className="flex min-h-screen w-full flex-col bg-stone-50 dark:bg-zinc-950 pb-24 transition-colors">
      {/* Header Profile Info */}
      <div className="flex flex-col items-center justify-center pt-12 pb-8 bg-white dark:bg-zinc-900 border-b border-black/5 dark:border-white/5 transition-colors">
        <div className="relative mb-4">
          <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-stone-100 dark:border-zinc-800 bg-stone-200 dark:bg-zinc-800">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=10b981" 
              alt="User Avatar"
              className="h-full w-full object-cover"
            />
          </div>
          <button className="absolute bottom-0 right-0 rounded-full bg-emerald-500 p-1.5 text-white shadow-lg border-2 border-white dark:border-zinc-900">
            <User className="h-4 w-4" />
          </button>
        </div>
        <h1 className="text-xl font-bold text-zinc-900 dark:text-white">John Doe</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">john.doe@example.com</p>
      </div>

      <div className="px-4 py-6 space-y-6">
        
        {/* Settings Group */}
        <section>
          <h2 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2 ml-2">Account Settings</h2>
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 overflow-hidden shadow-sm dark:shadow-none transition-colors">
            <ProfileOption icon={<User className="h-5 w-5" />} title="Personal Information" />
            <div className="h-px w-full bg-black/5 dark:bg-white/5 ml-12" />
            <ProfileOption icon={<CreditCard className="h-5 w-5" />} title="Payment Methods" />
            <div className="h-px w-full bg-black/5 dark:bg-white/5 ml-12" />
            <ProfileOption icon={<Bell className="h-5 w-5" />} title="Notifications" />
          </div>
        </section>

        {/* App Settings Group */}
        <section>
          <h2 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2 ml-2">Preferences</h2>
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 overflow-hidden p-4 flex items-center justify-between shadow-sm dark:shadow-none transition-colors">
            <div className="flex items-center space-x-3 text-zinc-700 dark:text-zinc-300">
              {mounted && isDarkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              <span className="text-sm font-medium">Dark Mode</span>
            </div>
            
            {/* Toggle Switch */}
            <button 
              onClick={handleThemeToggle}
              className={`relative h-6 w-11 rounded-full transition-colors ${mounted && isDarkMode ? 'bg-emerald-500' : 'bg-zinc-300 dark:bg-zinc-700'}`}
            >
              <span 
                className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${mounted && isDarkMode ? 'translate-x-5' : 'translate-x-0'}`} 
              />
            </button>
          </div>
        </section>

        {/* Support & Logout Group */}
        <section>
          <h2 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2 ml-2">Support</h2>
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 overflow-hidden shadow-sm dark:shadow-none transition-colors">
            <ProfileOption icon={<HelpCircle className="h-5 w-5" />} title="Help Center" />
            <div className="h-px w-full bg-black/5 dark:bg-white/5 ml-12" />
            <button 
              onClick={handleLogout}
              className="flex w-full items-center justify-between p-4 transition-colors active:bg-zinc-100 dark:active:bg-zinc-800 text-red-500"
            >
              <div className="flex items-center space-x-3">
                <LogOut className="h-5 w-5" />
                <span className="text-sm font-medium">Log Out</span>
              </div>
            </button>
          </div>
        </section>

      </div>
      
      <p className="mt-auto pb-8 text-center text-xs font-medium text-zinc-400 dark:text-zinc-600">
        BarberApp Version 1.0.0
      </p>
    </main>
  );
}

function ProfileOption({ icon, title }: { icon: React.ReactNode, title: string }) {
  return (
    <button className="flex w-full items-center justify-between p-4 text-zinc-700 dark:text-zinc-300 transition-colors active:bg-zinc-100 dark:active:bg-zinc-800">
      <div className="flex items-center space-x-3">
        {icon}
        <span className="text-sm font-medium">{title}</span>
      </div>
      <ChevronRight className="h-4 w-4 text-zinc-400 dark:text-zinc-500" />
    </button>
  );
}
