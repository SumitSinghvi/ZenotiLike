"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, CreditCard, Wallet, Calendar as CalendarIcon, Clock } from "lucide-react";
import { useStore } from "@/store/use-store";
import Link from "next/link";
import Image from "next/image";

const TIME_SLOTS = ["09:00 AM", "10:00 AM", "11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM", "05:00 PM"];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, currentShop, selectedBarber, setBarber, selectedDate, setDate, selectedTime, setTime, checkout, getCartTotal } = useStore();
  
  const [paymentMethod, setPaymentMethod] = useState<"shop" | "card">("shop");

  if (!currentShop || cart.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-4">
        <p className="text-zinc-400">Your cart is empty.</p>
        <button onClick={() => router.back()} className="mt-4 text-emerald-500">Go back</button>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const platformFee = 2;
  const total = subtotal + platformFee;

  const handleConfirm = () => {
    if (!selectedBarber || !selectedDate || !selectedTime) return;
    // Simulate API call and checkout
    setTimeout(() => {
      checkout();
      router.push("/checkout/success");
    }, 800);
  };

  // Generate next 7 days for the date picker
  const dates = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  return (
    <main className="flex w-full flex-col pb-24 bg-stone-50 dark:bg-zinc-950 min-h-screen transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-40 flex w-full items-center justify-center bg-white/80 dark:bg-zinc-950/80 px-4 py-4 backdrop-blur-md border-b border-black/5 dark:border-white/5 transition-colors">
        <button onClick={() => router.back()} className="absolute left-4 p-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold text-zinc-900 dark:text-white">Checkout</h1>
      </header>

      <div className="px-4 py-6 space-y-8">
        
        {/* Order Summary */}
        <section>
          <h2 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-3">Order Summary</h2>
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 p-4 space-y-4 shadow-sm dark:shadow-none transition-colors">
            <h3 className="font-semibold text-zinc-900 dark:text-white">{currentShop.name}</h3>
            <div className="space-y-3">
              {cart.map(item => (
                <div key={item.id} className="flex items-start justify-between text-sm">
                  <div className="flex flex-col">
                    <span className="text-zinc-700 dark:text-zinc-300">{item.quantity}x {item.name}</span>
                    <span className="text-xs text-zinc-500">{item.durationMinutes} mins</span>
                  </div>
                  <span className="text-zinc-900 dark:text-white font-medium">${item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-black/5 dark:border-white/5 pt-3 space-y-2 text-sm transition-colors">
              <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                <span>Platform Fee</span>
                <span>${platformFee}</span>
              </div>
              <div className="flex justify-between text-zinc-900 dark:text-white font-bold text-base pt-1">
                <span>Total</span>
                <span className="text-emerald-600 dark:text-emerald-500">${total}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Barber Selection */}
        <section>
          <h2 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-3">Select Specialist</h2>
          <div className="flex overflow-x-auto hide-scrollbar space-x-3 pb-2 -mx-4 px-4">
            {currentShop.barbers?.map((barber) => (
              <button 
                key={barber.id}
                onClick={() => setBarber(barber)}
                className={`relative flex flex-col items-center justify-center rounded-2xl border p-3 shrink-0 w-28 transition-all ${selectedBarber?.id === barber.id ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 shadow-sm dark:shadow-none' : 'border-black/5 dark:border-white/5 bg-white dark:bg-zinc-900'}`}
              >
                {selectedBarber?.id === barber.id && (
                  <div className="absolute top-2 right-2 rounded-full bg-emerald-500 p-0.5">
                    <Check className="h-3 w-3 text-white" />
                  </div>
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={barber.avatarUrl} alt={barber.name} className="h-12 w-12 rounded-full object-cover mb-2 border border-black/5 dark:border-transparent" />
                <span className="text-xs font-semibold text-zinc-900 dark:text-white truncate w-full text-center">{barber.name}</span>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">⭐ {barber.rating}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Date & Time Selection */}
        <section className={`transition-opacity ${!selectedBarber ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
          <h2 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-3">Date & Time</h2>
          
          {/* Dates */}
          <div className="flex overflow-x-auto hide-scrollbar space-x-2 pb-3 -mx-4 px-4">
            {dates.map((date, i) => {
              const isSelected = selectedDate?.toDateString() === date.toDateString();
              const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
              const dayNum = date.getDate();
              
              return (
                <button 
                  key={i}
                  onClick={() => setDate(date)}
                  className={`flex flex-col items-center justify-center rounded-xl border p-3 shrink-0 w-16 transition-all ${isSelected ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 shadow-sm dark:shadow-none' : 'border-black/5 dark:border-white/5 bg-white dark:bg-zinc-900'}`}
                >
                  <span className={`text-[10px] uppercase font-semibold ${isSelected ? 'text-emerald-600 dark:text-emerald-500' : 'text-zinc-500'}`}>{dayName}</span>
                  <span className={`text-lg font-bold mt-1 ${isSelected ? 'text-zinc-900 dark:text-white' : 'text-zinc-400 dark:text-zinc-300'}`}>{dayNum}</span>
                </button>
              );
            })}
          </div>

          {/* Times */}
          <div className="grid grid-cols-3 gap-2 mt-2">
            {TIME_SLOTS.map((time) => (
              <button 
                key={time}
                onClick={() => setTime(time)}
                className={`py-2 rounded-xl border text-xs font-semibold transition-all ${selectedTime === time ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-white shadow-sm dark:shadow-none' : 'border-black/5 dark:border-white/5 bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 hover:bg-stone-50 dark:hover:bg-zinc-800'}`}
              >
                {time}
              </button>
            ))}
          </div>
        </section>

        {/* Payment Method */}
        <section className={`transition-opacity ${(!selectedBarber || !selectedDate || !selectedTime) ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
          <h2 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-3">Payment Method</h2>
          <div className="space-y-3">
            <button 
              onClick={() => setPaymentMethod("shop")}
              className={`flex items-center w-full rounded-2xl border p-4 transition-all shadow-sm dark:shadow-none ${paymentMethod === 'shop' ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/5' : 'border-black/5 dark:border-white/5 bg-white dark:bg-zinc-900'}`}
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-full mr-4 ${paymentMethod === 'shop' ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-500' : 'bg-black/5 dark:bg-white/5 text-zinc-400'}`}>
                <Wallet className="h-5 w-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-semibold text-zinc-900 dark:text-white">Pay at Shop</span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">Pay directly after service</span>
              </div>
              {paymentMethod === 'shop' && <Check className="ml-auto h-5 w-5 text-emerald-600 dark:text-emerald-500" />}
            </button>

            <button 
              onClick={() => setPaymentMethod("card")}
              className={`flex items-center w-full rounded-2xl border p-4 transition-all shadow-sm dark:shadow-none ${paymentMethod === 'card' ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/5' : 'border-black/5 dark:border-white/5 bg-white dark:bg-zinc-900'}`}
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-full mr-4 ${paymentMethod === 'card' ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-500' : 'bg-black/5 dark:bg-white/5 text-zinc-400'}`}>
                <CreditCard className="h-5 w-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-semibold text-zinc-900 dark:text-white">Credit Card</span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">Secure online payment</span>
              </div>
              {paymentMethod === 'card' && <Check className="ml-auto h-5 w-5 text-emerald-600 dark:text-emerald-500" />}
            </button>
            
            {/* Mock Card Form */}
            {paymentMethod === 'card' && (
              <div className="animate-in slide-in-from-top-2 p-4 rounded-2xl bg-stone-100 dark:bg-zinc-900/50 border border-black/5 dark:border-white/5 space-y-4">
                <input type="text" placeholder="Card Number" className="w-full bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500 placeholder:text-zinc-400 dark:placeholder:text-zinc-600" defaultValue="4242 4242 4242 4242" />
                <div className="flex space-x-3">
                  <input type="text" placeholder="MM/YY" className="w-1/2 bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500 placeholder:text-zinc-400 dark:placeholder:text-zinc-600" defaultValue="12/26" />
                  <input type="text" placeholder="CVC" className="w-1/2 bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500 placeholder:text-zinc-400 dark:placeholder:text-zinc-600" defaultValue="123" />
                </div>
              </div>
            )}
          </div>
        </section>

      </div>

      {/* Confirm Action */}
      <div className="fixed bottom-0 left-0 right-0 z-50 mx-auto w-full max-w-md bg-stone-50 dark:bg-zinc-950 p-4 pb-safe border-t border-black/5 dark:border-white/5 transition-colors">
        <button 
          onClick={handleConfirm}
          disabled={!selectedBarber || !selectedDate || !selectedTime}
          className="flex w-full items-center justify-center rounded-xl bg-emerald-600 py-4 text-sm font-bold text-white shadow-lg transition-transform active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100"
        >
          Confirm Appointment • ${total}
        </button>
      </div>
    </main>
  );
}
