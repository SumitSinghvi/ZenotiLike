"use client";

import { Home, Search, Calendar, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Home", href: "/", icon: Home },
  { name: "Search", href: "/search", icon: Search },
  { name: "Bookings", href: "/bookings", icon: Calendar },
  { name: "Profile", href: "/profile", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 mx-auto w-full max-w-md border-t border-black/5 dark:border-white/5 bg-white/80 dark:bg-zinc-950/80 px-6 pb-safe pt-2 backdrop-blur-xl transition-colors">
      <div className="flex items-center justify-between">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className="flex w-16 flex-col items-center justify-center space-y-1 py-1"
            >
              <div className={`flex items-center justify-center rounded-xl p-1.5 transition-all duration-300 ${isActive ? 'text-emerald-600 dark:text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-300'}`}>
                <item.icon className={`h-6 w-6 transition-transform duration-300 ${isActive ? 'scale-110' : 'scale-100'}`} />
              </div>
              <span className={`text-[10px] font-semibold transition-colors duration-300 ${isActive ? 'text-emerald-600 dark:text-emerald-500' : 'text-zinc-500 dark:text-zinc-500'}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
