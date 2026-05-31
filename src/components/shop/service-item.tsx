"use client";

import { Plus, Minus } from "lucide-react";
import type { Service, Shop } from "@/lib/mock-data";
import { useStore } from "@/store/use-store";

interface ServiceItemProps {
  service: Service;
  shop: Shop;
}

export function ServiceItem({ service, shop }: ServiceItemProps) {
  const { cart, addToCart, removeFromCart } = useStore();
  
  const cartItem = cart.find(item => item.id === service.id);

  return (
    <div className="flex items-start justify-between rounded-2xl bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 p-4 shadow-sm dark:shadow-none transition-colors">
      <div className="flex flex-col flex-1 pr-4">
        <h3 className="font-bold text-zinc-900 dark:text-white">{service.name}</h3>
        {service.description && (
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">{service.description}</p>
        )}
        <div className="mt-2 flex items-center space-x-3 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
          <span>${service.price}</span>
          <span className="text-zinc-300 dark:text-zinc-600">•</span>
          <span>{service.durationMinutes} min</span>
        </div>
      </div>

      <div className="flex flex-col items-end justify-center">
        {cartItem ? (
          <div className="flex items-center space-x-3 rounded-full bg-emerald-100 dark:bg-emerald-500/20 px-2 py-1 transition-colors">
            <button 
              onClick={() => removeFromCart(service.id)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-500 active:scale-95 shadow-sm dark:shadow-none"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-4 text-center text-sm font-bold text-emerald-700 dark:text-emerald-500">{cartItem.quantity}</span>
            <button 
              onClick={() => addToCart(service, shop)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 dark:bg-emerald-500 text-white active:scale-95 shadow-sm dark:shadow-none"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button 
            onClick={() => addToCart(service, shop)}
            className="rounded-full bg-stone-100 dark:bg-zinc-800 border border-black/5 dark:border-white/5 px-4 py-2 text-sm font-bold text-emerald-600 dark:text-emerald-500 active:scale-95 shadow-sm dark:shadow-none transition-colors"
          >
            Add
          </button>
        )}
      </div>
    </div>
  );
}
