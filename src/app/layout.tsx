import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/providers";
import { BottomNav } from "@/components/layout/bottom-nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "BarberApp - Book Salon & Barber Appointments",
  description: "Find and book the best barbers and salons near you.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-stone-100 text-zinc-950 dark:bg-zinc-950 dark:text-white selection:bg-emerald-500/30 overflow-y-scroll transition-colors">
        <Providers>
          <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-stone-50 dark:bg-black relative shadow-2xl ring-1 ring-black/5 dark:ring-white/10 pb-20 transition-colors">
            {children}
            <BottomNav />
          </div>
        </Providers>
      </body>
    </html>
  );
}
