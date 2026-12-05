"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { TYPE_COLORS } from "./listing-colors";

const ListingsMapCanvas = dynamic(() => import("./ListingsMapCanvas"), {
  ssr: false,
  loading: () => <div className="h-full min-h-[420px] w-full animate-pulse bg-slate-100" />,
});

export type MapListing = {
  id: string;
  name: string;
  type: string;
  typeLabel: string;
  city: string | null;
  state: string | null;
  priceLabel: string | null;
  latitude: number;
  longitude: number;
};

export function ListingsExplorer({ listings }: { listings: MapListing[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:h-[640px] lg:grid-cols-[340px_1fr]">
      <ul className="max-h-[320px] divide-y divide-slate-100 overflow-y-auto lg:max-h-none">
        {listings.length === 0 && (
          <li className="px-5 py-10 text-center text-sm text-slate-500">
            No listings with a map location match these filters.
          </li>
        )}
        {listings.map((listing) => {
          const active = listing.id === selectedId;
          const place = [listing.city, listing.state].filter(Boolean).join(", ");
          return (
            <li
              key={listing.id}
              className={cn(
                "flex items-start transition",
                active ? "bg-[#4C4BFF]/[0.07]" : "hover:bg-slate-50"
              )}
            >
              <button
                type="button"
                onClick={() => setSelectedId(listing.id)}
                className="flex min-w-0 flex-1 items-start gap-3 py-4 pl-5 pr-2 text-left"
              >
                <span
                  className={cn(
                    "mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full",
                    TYPE_COLORS[listing.type]?.dot ?? "bg-[#4C4BFF]"
                  )}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-slate-900">
                    {listing.name}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3 w-3" />
                    {place || "—"} · {listing.typeLabel}
                  </span>
                  {listing.priceLabel && (
                    <span className="mt-1 block text-sm font-bold text-slate-900">
                      {listing.priceLabel}
                      <span className="text-xs font-normal text-slate-500"> /mo</span>
                    </span>
                  )}
                </span>
              </button>
              <Link
                href={`/marketplace/${listing.id}`}
                className="mr-3 mt-4 shrink-0 rounded-lg p-1 text-slate-400 hover:bg-[#4C4BFF]/10 hover:text-[#4C4BFF]"
                aria-label={`View ${listing.name}`}
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="relative z-0 h-[420px] border-t border-slate-200 lg:h-full lg:border-l lg:border-t-0">
        <ListingsMapCanvas
          listings={listings}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
    </div>
  );
}
