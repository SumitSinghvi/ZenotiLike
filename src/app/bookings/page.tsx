"use client";

import { useStore, type Booking } from "@/store/use-store";
import { Calendar as CalendarIcon, Clock, MapPin, XCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function BookingsPage() {
  const { bookings, cancelBooking } = useStore();

  const sortedBookings = [...bookings].sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <main className="flex min-h-screen w-full flex-col bg-stone-50 dark:bg-zinc-950 pb-24 transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-40 flex w-full items-center justify-center bg-white/80 dark:bg-zinc-950/80 px-4 py-4 backdrop-blur-md border-b border-black/5 dark:border-white/5 transition-colors">
        <h1 className="text-base font-bold text-zinc-900 dark:text-white">My Appointments</h1>
      </header>

      <div className="px-4 py-6 space-y-4">
        {sortedBookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 mb-4 shadow-sm dark:shadow-none">
              <CalendarIcon className="h-6 w-6 text-zinc-400 dark:text-zinc-500" />
            </div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">No bookings yet</h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-[250px]">
              You have no upcoming or past appointments. Start exploring shops near you.
            </p>
            <Link 
              href="/"
              className="mt-6 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition-transform active:scale-95"
            >
              Explore Shops
            </Link>
          </div>
        ) : (
          sortedBookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} onCancel={() => cancelBooking(booking.id)} />
          ))
        )}
      </div>
    </main>
  );
}

function BookingCard({ booking, onCancel }: { booking: Booking, onCancel: () => void }) {
  const isCancelled = booking.status === "cancelled";
  
  return (
    <div className={`rounded-2xl border bg-white dark:bg-zinc-900 p-4 transition-all shadow-sm dark:shadow-none ${isCancelled ? 'border-red-500/20 opacity-75' : 'border-black/5 dark:border-white/5'}`}>
      <div className="flex items-start justify-between border-b border-black/5 dark:border-white/5 pb-3">
        <div className="flex flex-col">
          <span className="text-sm font-bold text-zinc-900 dark:text-white">{booking.shop.name}</span>
          <div className="mt-1 flex items-center space-x-1 text-xs text-zinc-500 dark:text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
            <span className="truncate max-w-[200px]">{booking.shop.address}</span>
          </div>
        </div>
        
        {isCancelled ? (
          <span className="flex items-center space-x-1 text-[10px] font-bold text-red-500 uppercase bg-red-500/10 px-2 py-1 rounded-full">
            <XCircle className="h-3 w-3" />
            <span>Cancelled</span>
          </span>
        ) : (
          <span className="flex items-center space-x-1 text-[10px] font-bold text-emerald-500 uppercase bg-emerald-500/10 px-2 py-1 rounded-full">
            <CheckCircle2 className="h-3 w-3" />
            <span>Confirmed</span>
          </span>
        )}
      </div>

      <div className="flex items-center justify-between py-3">
        <div className="flex flex-col space-y-1">
          <div className="flex items-center space-x-2 text-sm text-zinc-800 dark:text-white">
            <CalendarIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-500" />
            <span>{new Date(booking.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-zinc-800 dark:text-white">
            <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-500" />
            <span>{booking.time}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-right">
          <div className="flex flex-col">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Specialist</span>
            <span className="text-sm font-bold text-zinc-900 dark:text-white">{booking.barber.name}</span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={booking.barber.avatarUrl} alt={booking.barber.name} className="h-8 w-8 rounded-full object-cover ml-2 border border-black/5 dark:border-transparent" />
        </div>
      </div>
      
      <div className="flex items-center justify-between pt-3 border-t border-black/5 dark:border-white/5">
        <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">{booking.services.length} services • ${booking.totalPrice}</span>
        
        {!isCancelled && (
          <button 
            onClick={onCancel}
            className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-bold text-red-500 transition-colors active:bg-red-500/20"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
