"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search as SearchIcon, ChevronLeft } from "lucide-react";
import { ShopCard } from "@/components/shop/shop-card";
import { MOCK_SHOPS, CATEGORIES } from "@/lib/mock-data";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredShops = useMemo(() => {
    let result = MOCK_SHOPS;

    if (activeCategory) {
      result = result.filter(shop => 
        shop.categories.includes(activeCategory)
      );
    }

    if (query.trim()) {
      const lowerQuery = query.toLowerCase();
      result = result.filter((shop) => {
        // Match shop name
        if (shop.name.toLowerCase().includes(lowerQuery)) return true;
        
        // Match category
        if (shop.categories.some(c => c.toLowerCase().includes(lowerQuery))) return true;

        // Match service name
        if (shop.services.some(s => s.name.toLowerCase().includes(lowerQuery))) return true;

        return false;
      });
    }

    return result;
  }, [query, activeCategory]);

  return (
    <main className="flex min-h-screen w-full flex-col bg-black pb-6">
      {/* Header Area */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md pt-12 pb-4 px-4">
        <div className="flex items-center gap-3">
          <Link 
            href="/" 
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-900 border border-white/5 text-white transition-colors hover:bg-zinc-800"
          >
            <ChevronLeft className="h-5 w-5" />
          </Link>
          
          <div className="relative flex flex-1 items-center rounded-full bg-zinc-900 border border-white/10 px-4 py-2.5 shadow-inner transition-colors focus-within:border-emerald-500/50 focus-within:bg-zinc-800/80">
            <SearchIcon className="h-4 w-4 text-emerald-500 mr-2.5" />
            <input 
              autoFocus
              type="text" 
              placeholder="Search barbers, salons..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
            />
            {query && (
              <button 
                onClick={() => setQuery("")}
                className="text-xs font-medium text-zinc-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>
        
        {/* Category Filters */}
        <div className="mt-4 flex w-full overflow-x-auto hide-scrollbar space-x-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={`flex shrink-0 items-center rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              activeCategory === null 
                ? "bg-emerald-500 text-black" 
                : "bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-800"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`flex shrink-0 items-center rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === category.name 
                  ? "bg-emerald-500 text-black" 
                  : "bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-800"
              }`}
            >
              {category.icon} <span className="ml-1.5">{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results Area */}
      <div className="mt-4 px-4 flex flex-col space-y-4">
        {filteredShops.length > 0 ? (
          <>
            <p className="text-xs font-medium text-zinc-500">
              Found {filteredShops.length} result{filteredShops.length !== 1 && 's'}
            </p>
            <div className="flex flex-col space-y-5">
              {filteredShops.map((shop) => (
                <ShopCard key={shop.id} shop={shop} />
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-zinc-900 border border-white/5">
              <SearchIcon className="h-6 w-6 text-zinc-500" />
            </div>
            <h3 className="text-lg font-semibold text-white">No results found</h3>
            <p className="mt-2 text-sm text-zinc-400 max-w-[200px]">
              Try adjusting your search query or removing category filters.
            </p>
            <button 
              onClick={() => {
                setQuery("");
                setActiveCategory(null);
              }}
              className="mt-6 rounded-full bg-white/10 px-6 py-2 text-sm font-medium text-white hover:bg-white/20 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
