"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { MapListing } from "./ListingsExplorer";
import { TYPE_COLORS } from "./listing-colors";

const DEFAULT_CENTER: L.LatLngTuple = [20.5937, 78.9629];

function pinIcon(color: string, active: boolean) {
  const size = active ? 26 : 20;
  return L.divIcon({
    className: "tabellone-map-pin",
    html: `<span style="display:block;width:${size}px;height:${size}px;border-radius:50% 50% 50% 0;background:${color};transform:rotate(-45deg);border:2px solid #fff;box-shadow:0 3px 10px rgba(15,23,42,.35)"></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function popupHtml(listing: MapListing) {
  const color = TYPE_COLORS[listing.type]?.hex ?? "#4C4BFF";
  const place = [listing.city, listing.state].filter(Boolean).join(", ");
  return `
    <div style="min-width:200px;font-family:inherit">
      <span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:${color};background:${color}1a">${escapeHtml(listing.typeLabel)}</span>
      <p style="margin:6px 0 2px;font-size:14px;font-weight:700;color:#0f172a">${escapeHtml(listing.name)}</p>
      ${place ? `<p style="margin:0;font-size:12px;color:#64748b">${escapeHtml(place)}</p>` : ""}
      ${listing.priceLabel ? `<p style="margin:6px 0 0;font-size:13px;font-weight:700;color:#0f172a">${escapeHtml(listing.priceLabel)}<span style="font-weight:400;color:#64748b"> /mo</span></p>` : ""}
      <a href="/marketplace/${encodeURIComponent(listing.id)}" style="display:inline-block;margin-top:8px;font-size:12px;font-weight:700;color:#4C4BFF;text-decoration:none">View details →</a>
    </div>`;
}

export default function ListingsMapCanvas({
  listings,
  selectedId,
  onSelect,
}: {
  listings: MapListing[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, { zoomControl: true }).setView(DEFAULT_CENTER, 5);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);
    mapRef.current = map;

    const timer = window.setTimeout(() => map.invalidateSize(), 250);
    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current.clear();

    for (const listing of listings) {
      const color = TYPE_COLORS[listing.type]?.hex ?? "#4C4BFF";
      const marker = L.marker([listing.latitude, listing.longitude], {
        icon: pinIcon(color, false),
        title: listing.name,
      })
        .bindPopup(popupHtml(listing))
        .on("click", () => onSelectRef.current(listing.id))
        .addTo(map);
      markersRef.current.set(listing.id, marker);
    }

    if (listings.length === 1) {
      map.setView([listings[0].latitude, listings[0].longitude], 13);
    } else if (listings.length > 1) {
      const bounds = L.latLngBounds(listings.map((l) => [l.latitude, l.longitude] as L.LatLngTuple));
      map.fitBounds(bounds, { padding: [48, 48], maxZoom: 13 });
    } else {
      map.setView(DEFAULT_CENTER, 5);
    }
  }, [listings]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    for (const listing of listings) {
      const marker = markersRef.current.get(listing.id);
      if (!marker) continue;
      const color = TYPE_COLORS[listing.type]?.hex ?? "#4C4BFF";
      const active = listing.id === selectedId;
      marker.setIcon(pinIcon(color, active));
      marker.setZIndexOffset(active ? 1000 : 0);
      if (active) {
        map.flyTo([listing.latitude, listing.longitude], Math.max(map.getZoom(), 14), {
          duration: 0.6,
        });
        marker.openPopup();
      }
    }
  }, [selectedId, listings]);

  return <div ref={containerRef} className="h-full min-h-[420px] w-full" />;
}
