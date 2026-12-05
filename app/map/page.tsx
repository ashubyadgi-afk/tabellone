import Link from "next/link";
import { MapPinned } from "lucide-react";
import { PublicNav } from "@/components/layout/PublicNav";
import { ListingsExplorer, type MapListing } from "@/components/map/ListingsExplorer";
import { TYPE_COLORS } from "@/components/map/listing-colors";
import { listPublicAdSpaces } from "@/lib/services/marketplace.service";
import { pricePublicListings } from "@/lib/services/pricing.service";
import { AD_SPACE_TYPES, adSpaceTypeLabel } from "@/lib/marketplace/search";
import { cn, formatCurrency } from "@/lib/utils";

export const metadata = {
  title: "Map — Tabellone",
};

const selectClass =
  "rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm focus:border-[#4C4BFF] focus:outline-none focus:ring-2 focus:ring-[#4C4BFF]/20";

export default async function MapPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string; type?: string }>;
}) {
  const { city = "", type = "" } = await searchParams;
  const priced = await pricePublicListings(await listPublicAdSpaces({ take: 200 }));

  const cities = Array.from(
    new Set(priced.map(({ space }) => space.city).filter((c): c is string => Boolean(c)))
  ).sort((a, b) => a.localeCompare(b));

  const matching = priced.filter(({ space }) => {
    if (city && space.city?.toLowerCase() !== city.toLowerCase()) return false;
    if (type && space.adSpaceType !== type) return false;
    return true;
  });

  const listings: MapListing[] = matching.flatMap(({ space, customerPrice }) => {
    if (space.latitude == null || space.longitude == null) return [];
    const price = customerPrice ?? space.basePrice;
    return [
      {
        id: space.id,
        name: space.name,
        type: space.adSpaceType,
        typeLabel: adSpaceTypeLabel(space.adSpaceType),
        city: space.city,
        state: space.state,
        priceLabel: price != null ? formatCurrency(price) : null,
        latitude: space.latitude,
        longitude: space.longitude,
      },
    ];
  });
  const hiddenCount = matching.length - listings.length;
  const filtered = Boolean(city || type);

  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNav />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#4C4BFF]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#4C4BFF] ring-1 ring-[#4C4BFF]/20">
              <MapPinned className="h-3.5 w-3.5" />
              Map view
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900">
              Find ad spaces on the map
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {listings.length} verified {listings.length === 1 ? "listing" : "listings"}
              {filtered ? " match your filters" : " across India"}
              {hiddenCount > 0 && ` · ${hiddenCount} without a map location not shown`}
            </p>
          </div>

          <form method="get" className="flex flex-wrap items-center gap-2">
            <select name="city" defaultValue={city} className={selectClass} aria-label="City">
              <option value="">All cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select name="type" defaultValue={type} className={selectClass} aria-label="Type of space">
              <option value="">All types</option>
              {AD_SPACE_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-[#4C4BFF] to-[#8C47EE] px-4 py-2 text-sm font-semibold text-white shadow-md shadow-[#4C4BFF]/25 transition hover:-translate-y-0.5"
            >
              Apply
            </button>
            {filtered && (
              <Link
                href="/map"
                className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              >
                Clear
              </Link>
            )}
          </form>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
          {AD_SPACE_TYPES.map((t) => (
            <span key={t.value} className="inline-flex items-center gap-1.5">
              <span className={cn("h-2.5 w-2.5 rounded-full", TYPE_COLORS[t.value]?.dot)} />
              {t.label}
            </span>
          ))}
        </div>

        <div className="mt-4">
          <ListingsExplorer listings={listings} />
        </div>
      </main>
    </div>
  );
}
