import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, Scissors } from "lucide-react";
import type { Shop } from "@/lib/mock-data";

export function ShopCard({ shop }: { shop: Shop }) {
  return (
    <Link href={`/shop/${shop.id}`} className="group flex flex-col rounded-2xl bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 p-3 shadow-sm dark:shadow-none transition-all active:scale-[0.98]">
      <div className="relative h-40 w-full overflow-hidden rounded-xl bg-stone-200 dark:bg-zinc-800">
        {/* We use standard img for mock since next/image needs host config for external URLs, but in a real app we'd configure next.config.ts */}
        <img
          src={shop.imageUrl}
          alt={shop.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex items-center space-x-1 rounded-full bg-black/60 px-2 py-1 text-xs font-medium text-white backdrop-blur-md">
          <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
          <span>{shop.rating}</span>
          <span className="text-zinc-400">({shop.reviews})</span>
        </div>
      </div>
      
      <div className="mt-3 flex flex-col">
        <div className="flex items-start justify-between">
          <h3 className="text-base font-bold text-zinc-900 dark:text-white">{shop.name}</h3>
          <div className="flex items-center space-x-1 rounded-md bg-emerald-100 dark:bg-emerald-500/20 px-1.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-500">
            <Star className="h-3 w-3 fill-current" />
            <span>{shop.rating}</span>
          </div>
        </div>
        
        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{shop.categories.join(" • ")}</p>
        
        <div className="mt-2 flex items-center space-x-3 text-xs text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center">
            <MapPin className="mr-1 h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500" />
            {shop.distance}
          </div>
          <div className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-600" />
          <div className="flex items-center">
            <Scissors className="mr-1 h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500" />
            {shop.services.length} services
          </div>
        </div>
      </div>
    </Link>
  );
}
