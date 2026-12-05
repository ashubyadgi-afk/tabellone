import Link from "next/link";
import { LogOut, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function initialsFromName(name: string) {
  const parts = name
    .replace(/@.*/, "")
    .trim()
    .split(/[\s._-]+/)
    .filter(Boolean);
  if (parts.length === 0) return "T";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function DotGrid({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 40"
      className={cn("pointer-events-none absolute h-10 w-16", className)}
    >
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <circle
            key={`${row}-${col}`}
            cx={6 + col * 17}
            cy={6 + row * 14}
            r={2}
            fill="white"
            fillOpacity={0.28}
          />
        ))
      )}
    </svg>
  );
}

export function SidebarWaves() {
  return (
    <div
      aria-hidden
      className="dashboard-pane-waves pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 256 220"
        preserveAspectRatio="none"
        className="absolute -left-10 -top-8 h-56 w-72"
      >
        <path
          d="M0 0 H200 C150 30 120 60 70 90 C40 108 15 140 0 175 Z"
          fill="white"
          fillOpacity={0.12}
        />
        <path
          d="M0 0 H130 C95 35 60 70 25 100 C12 112 4 125 0 135 Z"
          fill="white"
          fillOpacity={0.1}
        />
      </svg>

      <svg
        viewBox="0 0 256 260"
        preserveAspectRatio="none"
        className="absolute -bottom-6 -right-14 h-72 w-80"
      >
        <path
          d="M256 30 C190 50 140 110 120 170 C105 215 70 245 20 260 H256 Z"
          fill="#e647a7"
          fillOpacity={0.3}
        />
        <path
          d="M256 110 C215 120 185 160 170 200 C160 230 135 252 100 260 H256 Z"
          fill="#ff8c3a"
          fillOpacity={0.26}
        />
        <path
          d="M256 30 C190 50 140 110 120 170 C105 215 70 245 20 260"
          fill="none"
          stroke="white"
          strokeOpacity={0.22}
          strokeWidth={1.5}
        />
      </svg>

      <DotGrid className="right-3 top-[5.6rem]" />
      <DotGrid className="bottom-[8.5rem] left-3" />
    </div>
  );
}

export function SidebarSectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 px-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
      {children}
    </p>
  );
}

export function SidebarNavLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium transition-all duration-200",
        active
          ? "bg-[#4C4BFF]/28 text-white shadow-[inset_0_0_0_1px_rgba(76,75,255,0.35)]"
          : "text-white/80 hover:bg-white/10 hover:text-white"
      )}
    >
      {active && (
        <span
          aria-hidden
          className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-[#ff8c3a]"
        />
      )}
      <span
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
          active
            ? "bg-gradient-to-br from-[#4c4bff] to-[#e647a7] text-white"
            : "bg-white/10 text-white/75 group-hover:bg-white/15 group-hover:text-white"
        )}
      >
        <Icon className="h-4 w-4" />
      </span>
      {label}
    </Link>
  );
}

export function SidebarLogo({ caption }: { caption: string }) {
  return (
    <div className="shrink-0 px-3 pb-2 pt-3">
      <div className="tabellone-logo-strip flex min-h-16 items-center px-4 py-2.5">
        <Link href="/" className="block">
          <span className="tabellone-gradient text-2xl font-bold tracking-tight">
            tabellone
          </span>
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
            {caption}
          </p>
        </Link>
      </div>
    </div>
  );
}

export function SidebarFooter({
  title,
  subtitle,
  href,
  active = false,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  active?: boolean;
}) {
  const card = (
    <>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#4c4bff] via-[#e647a7] to-[#ff8c3a] text-xs font-bold text-white">
        {initialsFromName(title)}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-white">{title}</p>
        {subtitle ? (
          <p className="truncate text-[11px] text-white/55">{subtitle}</p>
        ) : null}
      </div>
    </>
  );
  const cardClass = cn(
    "flex items-center gap-3 rounded-xl px-2.5 py-2.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] transition",
    active ? "bg-[#4C4BFF]/28" : "bg-white/10",
    href && "hover:bg-white/15"
  );

  return (
    <div className="shrink-0 border-t border-white/10 p-3">
      {href ? (
        <Link href={href} className={cardClass}>
          {card}
        </Link>
      ) : (
        <div className={cardClass}>{card}</div>
      )}
      <form action="/api/v1/auth/logout" method="POST" className="mt-2">
        <button
          type="submit"
          className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-sm text-white/60 transition hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </form>
    </div>
  );
}
