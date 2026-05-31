"use client";

import { ShoppingBag, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useStore } from "@/store/use-store";

export function FloatingCart() {
  const { cart, getCartTotal, currentShop } = useStore();
  
  if (cart.length === 0) return null;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = getCartTotal();

  return (
    <div className="fixed bottom-20 left-0 right-0 z-50 mx-auto w-full max-w-md px-4 animate-in slide-in-from-bottom-5 duration-300">
      <Link href="/checkout" className="flex items-center justify-between rounded-xl bg-emerald-600 p-4 shadow-lg shadow-emerald-600/20 dark:shadow-emerald-900/30 cursor-pointer active:scale-[0.98] transition-transform block">
        <div className="flex flex-col">
          <div className="flex items-center space-x-2 text-white">
            <ShoppingBag className="h-4 w-4" />
            <span className="text-sm font-bold">{totalItems} item{totalItems > 1 ? 's' : ''} added</span>
          </div>
          <span className="text-xs text-emerald-100 mt-0.5">{currentShop?.name}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-white">
          <span className="text-sm font-bold">${totalPrice}</span>
          <span className="text-emerald-300 dark:text-emerald-400">•</span>
          <span className="text-sm font-bold">Book</span>
          <ChevronRight className="h-4 w-4" />
        </div>
      </Link>
    </div>
  );
}
