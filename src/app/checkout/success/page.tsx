"use client";

import { Check, Calendar as CalendarIcon, MapPin } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
// Import confetti if we want, but for now we'll just use a CSS animation

export default function CheckoutSuccessPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-stone-50 dark:bg-zinc-950 p-6 transition-colors">
      
      <div className="flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-500">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-500/20">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500">
            <Check className="h-8 w-8 text-white stroke-[3]" />
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Booking Confirmed!</h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-[250px]">
          Your appointment has been successfully booked.
        </p>

        <div className="mt-8 w-full rounded-2xl bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 p-5 text-left shadow-sm dark:shadow-none transition-colors">
          <div className="flex items-start space-x-3 mb-4">
            <CalendarIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">Appointment Time</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Confirmed for your selected date and time.</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 pt-4 border-t border-black/5 dark:border-white/5 transition-colors">
            <MapPin className="h-5 w-5 text-emerald-600 dark:text-emerald-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">Shop Location</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">You will receive an email with directions.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex w-full flex-col space-y-3">
        <Link 
          href="/bookings"
          className="flex w-full items-center justify-center rounded-xl bg-zinc-900 dark:bg-white py-4 text-sm font-bold text-white dark:text-zinc-950 transition-transform active:scale-[0.98]"
        >
          View Bookings
        </Link>
        <Link 
          href="/"
          className="flex w-full items-center justify-center rounded-xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 py-4 text-sm font-bold text-zinc-900 dark:text-white shadow-sm dark:shadow-none transition-transform active:scale-[0.98]"
        >
          Return Home
        </Link>
      </div>

    </main>
  );
}
