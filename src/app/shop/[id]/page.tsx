import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Star, Share2, MapPin, Clock } from "lucide-react";
import { MOCK_SHOPS } from "@/lib/mock-data";
import { ServiceItem } from "@/components/shop/service-item";
import { FloatingCart } from "@/components/shop/floating-cart";

interface ShopPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ShopPage({ params }: ShopPageProps) {
  const resolvedParams = await params;
  const shop = MOCK_SHOPS.find((s) => s.id === resolvedParams.id);
  
  if (!shop) {
    notFound();
  }

  // Group services by category
  const servicesByCategory = shop.services.reduce((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {} as Record<string, typeof shop.services>);

  return (
    <main className="flex w-full flex-col pb-24">
      {/* Header Image & Top Nav */}
      <div className="relative h-64 w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={shop.imageUrl}
          alt={shop.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent" />
        
        <Link href="/" className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-transform active:scale-95">
          <ArrowLeft className="h-5 w-5 text-white" />
        </Link>
      </div>

      {/* Shop Info Container */}
      <div className="relative -mt-6 rounded-t-3xl bg-stone-50 dark:bg-zinc-950 px-4 pt-6 transition-colors">
        <div className="flex items-start justify-between">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">{shop.name}</h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{shop.categories.join(" • ")}</p>
          </div>
          <div className="flex items-center rounded-xl bg-emerald-100 dark:bg-emerald-500/10 px-2.5 py-1 text-emerald-600 dark:text-emerald-500 font-bold text-sm shadow-sm dark:shadow-none">
            <Star className="mr-1 h-3.5 w-3.5 fill-current" />
            {shop.rating}
          </div>
        </div>

        <div className="mt-4 flex items-center space-x-4 text-sm text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center">
            <MapPin className="mr-1 h-4 w-4" />
            {shop.distance}
          </div>
          <div className="flex items-center">
            <Clock className="mr-1 h-4 w-4" />
            Open until 8:00 PM
          </div>
        </div>
      </div>

      <div className="my-6 h-px w-full bg-zinc-200 dark:bg-zinc-800" />

      {/* Services List */}
      <div className="mt-6 px-4">
        {Object.entries(servicesByCategory).map(([category, services]) => (
          <div key={category} className="mb-8">
            <h2 className="mb-4 text-lg font-bold text-zinc-900 dark:text-white">{category}</h2>
            <div className="flex flex-col space-y-4">
              {services.map((service) => (
                <ServiceItem key={service.id} service={service} shop={shop} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <FloatingCart />
    </main>
  );
}
