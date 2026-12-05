"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Megaphone,
  CalendarClock,
  CreditCard,
  Crown,
  LifeBuoy,
  Receipt,
  Settings,
  ArrowUpRight,
  Store,
} from "lucide-react";
import {
  SidebarFooter,
  SidebarLogo,
  SidebarNavLink,
  SidebarSectionLabel,
  SidebarWaves,
} from "@/components/layout/SidebarDecor";

const workspaceNav = [
  { href: "/advertiser/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/advertiser/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/advertiser/booking-requests", label: "Bookings", icon: CalendarClock },
  { href: "/advertiser/payments", label: "Payments", icon: Receipt },
  { href: "/advertiser/wallet", label: "Wallet", icon: CreditCard },
];

const accountNav = [
  { href: "/advertiser/subscription", label: "Subscription", icon: Crown },
  { href: "/advertiser/concerns", label: "Queries", icon: LifeBuoy },
  { href: "/advertiser/settings", label: "Settings", icon: Settings },
];

export function AdvertiserSidebar({
  organizationName,
  userEmail,
}: {
  organizationName: string;
  userEmail: string;
}) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <aside className="dashboard-sidebar-pane flex h-screen w-64 shrink-0 flex-col text-white">
      <SidebarWaves />
      <SidebarLogo caption="Advertiser" />

      <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto px-3 pb-3 pt-2">
        <div>
          <SidebarSectionLabel>Workspace</SidebarSectionLabel>
          <div className="space-y-0.5">
            {workspaceNav.map((item) => (
              <SidebarNavLink key={item.href} {...item} active={isActive(item.href)} />
            ))}
          </div>
        </div>

        <div>
          <SidebarSectionLabel>Account</SidebarSectionLabel>
          <div className="space-y-0.5">
            {accountNav.map((item) => (
              <SidebarNavLink key={item.href} {...item} active={isActive(item.href)} />
            ))}
          </div>
        </div>

        <Link
          href="/marketplace"
          className="mt-1 flex items-center justify-between gap-2 rounded-xl bg-gradient-to-r from-[#e647a7]/25 to-[#ff8c3a]/30 px-3 py-2.5 text-sm font-semibold text-white shadow-[inset_0_0_0_1px_rgba(255,140,58,0.35)] transition hover:from-[#e647a7]/35 hover:to-[#ff8c3a]/45"
        >
          <span className="flex items-center gap-2">
            <Store className="h-4 w-4 text-[#ff8c3a]" />
            Browse marketplace
          </span>
          <ArrowUpRight className="h-4 w-4 text-[#ff8c3a]" />
        </Link>
      </nav>

      <SidebarFooter title={organizationName} subtitle={userEmail} />
    </aside>
  );
}
