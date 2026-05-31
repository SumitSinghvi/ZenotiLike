import { Search as SearchIcon } from "lucide-react";
import Link from "next/link";
import { MobileHeader } from "@/components/layout/mobile-header";
import { ShopCard } from "@/components/shop/shop-card";
import { MOCK_SHOPS, CATEGORIES } from "@/lib/mock-data";

export default function Home() {
  return (
    <main className="flex w-full flex-col pb-24 bg-stone-50 dark:bg-zinc-950 transition-colors">
      <MobileHeader />

      {/* Featured Banner / Hero */}
      <section className="px-4 py-6">
        <div className="relative overflow-hidden rounded-3xl bg-emerald-600 p-6 shadow-lg shadow-emerald-600/20">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-500/50 blur-3xl" />
          <h2 className="relative z-10 text-2xl font-bold text-white max-w-[200px] leading-tight">
            Find the best barbers near you
          </h2>
          <button className="relative z-10 mt-6 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-emerald-600 transition-transform active:scale-95">
            Book Now
          </button>
        </div>
      </section>

      {/* Search Bar */}
      <div className="px-4 mb-6">
        <Link href="/search" className="relative flex items-center w-full rounded-2xl bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 px-4 py-3 shadow-sm dark:shadow-inner transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/80 group">
          <SearchIcon className="h-5 w-5 text-zinc-400 mr-3 group-hover:text-emerald-500 transition-colors" />
          <div className="flex-1 text-sm text-zinc-500">
            Search for barbers, salons, or services...
          </div>
        </Link>
      </div>

      {/* Categories */}
      <section className="mb-8 pl-4">
        <div className="flex items-center justify-between pr-4 mb-4">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Categories</h3>
          <button className="text-sm font-medium text-emerald-600 dark:text-emerald-500">See All</button>
        </div>
        <div className="flex overflow-x-auto hide-scrollbar space-x-4 pb-2">
          {CATEGORIES.map((category) => (
            <button 
              key={category.name} 
              className="flex flex-col items-center justify-center space-y-2 shrink-0"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 shadow-sm dark:shadow-none transition-all active:scale-95">
                <span className="text-2xl">{category.icon}</span>
              </div>
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">{category.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Shops */}
      <section className="px-4">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">Featured Shops</h3>
        <div className="flex flex-col space-y-4">
          {MOCK_SHOPS.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      </section>
    </main>
  );
}
