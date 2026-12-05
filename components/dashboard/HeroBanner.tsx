import type { LucideIcon } from "lucide-react";
import { CalendarClock, Sparkles } from "lucide-react";

export const HERO_SECTION_CLASS =
  "relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4C4BFF] via-[#5E49F6] to-[#8C47EE] px-7 py-7 text-white shadow-[0_24px_48px_-22px_rgba(76,75,255,0.7)] ring-1 ring-inset ring-white/10 sm:px-9";

export const HERO_PRIMARY_BUTTON =
  "inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#4C4BFF] shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:shadow-xl";

export const HERO_SECONDARY_BUTTON =
  "inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:-translate-y-0.5 hover:bg-white/25";

export function HeroDecor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <svg
        viewBox="0 0 600 260"
        preserveAspectRatio="none"
        className="absolute -right-10 top-0 h-full w-[55%]"
      >
        <path
          d="M600 0 V260 H260 C340 230 380 170 430 120 C480 70 540 40 600 0 Z"
          fill="white"
          fillOpacity={0.07}
        />
        <path
          d="M600 60 V260 H380 C440 240 470 200 510 160 C545 125 570 95 600 60 Z"
          fill="#e647a7"
          fillOpacity={0.14}
        />
        <path
          d="M260 260 C340 230 380 170 430 120 C480 70 540 40 600 0"
          fill="none"
          stroke="white"
          strokeOpacity={0.18}
          strokeWidth={1.25}
        />
      </svg>
      <svg viewBox="0 0 64 40" className="absolute right-[26%] top-14 hidden h-10 w-16 lg:block">
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <circle
              key={`${row}-${col}`}
              cx={6 + col * 17}
              cy={6 + row * 14}
              r={2}
              fill="white"
              fillOpacity={0.22}
            />
          ))
        )}
      </svg>
      <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute -bottom-24 right-40 h-56 w-56 rounded-full bg-[#F06B3B]/25 blur-3xl" />
    </div>
  );
}

export function HeroChips({ role }: { role: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90 ring-1 ring-inset ring-white/20">
        <Sparkles className="h-3 w-3 text-[#ffb27a]" />
        {role}
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/10 px-2.5 py-1 text-[11px] font-medium text-white/80">
        <CalendarClock className="h-3 w-3" />
        {new Date().toLocaleDateString("en-IN", {
          weekday: "short",
          day: "numeric",
          month: "short",
        })}
      </span>
    </div>
  );
}

export function HeroHighlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-white via-white to-[#ffc9a3] bg-clip-text text-transparent">
      {children}
    </span>
  );
}

export function HeroButtonIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br from-[#4C4BFF] to-[#8C47EE] text-white">
      <Icon className="h-3.5 w-3.5" />
    </span>
  );
}

export function HeroStat({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: LucideIcon;
}) {
  return (
    <div className="group min-w-0 rounded-2xl bg-white/[0.09] p-4 ring-1 ring-inset ring-white/15 backdrop-blur-sm transition hover:bg-white/[0.14]">
      <div className="flex items-center justify-between gap-2">
        <p className="truncate text-[11px] font-semibold uppercase tracking-[0.1em] text-white/70">
          {label}
        </p>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
          <Icon className="h-3.5 w-3.5" />
        </span>
      </div>
      <p className="mt-2 truncate text-2xl font-semibold tabular-nums tracking-tight text-white sm:text-[1.65rem]">
        {value}
      </p>
      {hint ? <p className="mt-0.5 truncate text-xs text-white/60">{hint}</p> : null}
    </div>
  );
}
