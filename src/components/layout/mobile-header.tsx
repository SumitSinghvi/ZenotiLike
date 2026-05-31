import { MapPin, Bell, ChevronDown } from "lucide-react";

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-40 flex w-full items-center justify-between bg-white/80 dark:bg-zinc-950/80 px-4 py-4 backdrop-blur-md border-b border-black/5 dark:border-white/5 transition-colors">
      <div className="flex flex-col">
        <div className="flex items-center text-xs font-bold text-zinc-500 dark:text-zinc-400">
          <MapPin className="mr-1 h-3 w-3 text-emerald-600 dark:text-emerald-500" />
          YOUR LOCATION
          <ChevronDown className="ml-1 h-3 w-3" />
        </div>
        <div className="text-sm font-bold text-zinc-900 dark:text-white">
          San Francisco, CA
        </div>
      </div>
      
      <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 dark:bg-zinc-900 border border-black/5 dark:border-white/5 shadow-sm dark:shadow-none transition-colors">
        <Bell className="h-5 w-5 text-zinc-900 dark:text-white" />
        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-stone-100 dark:ring-zinc-900"></span>
      </button>
    </header>
  );
}
