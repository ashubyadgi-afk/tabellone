"use client";

import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardCheck,
  FileCheck,
  IndianRupee,
  Building2,
  Users,
  LifeBuoy,
} from "lucide-react";
import {
  SidebarFooter,
  SidebarLogo,
  SidebarNavLink,
  SidebarSectionLabel,
  SidebarWaves,
} from "@/components/layout/SidebarDecor";

const moderationNav = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/listings", label: "Listing approvals", icon: ClipboardCheck },
  { href: "/admin/booking-requests", label: "Booking requests", icon: FileCheck },
  { href: "/admin/queries", label: "Queries", icon: LifeBuoy },
];

const platformNav = [
  { href: "/admin/pricing", label: "Pricing rules", icon: IndianRupee },
  { href: "/admin/owners", label: "Owners", icon: Building2 },
  { href: "/admin/advertisers", label: "Advertisers", icon: Users },
];

export function AdminSidebar({ email }: { email: string }) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <aside className="dashboard-sidebar-pane flex h-screen w-64 shrink-0 flex-col text-white">
      <SidebarWaves />
      <SidebarLogo caption="Platform console" />

      <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto px-3 pb-3 pt-2">
        <div>
          <SidebarSectionLabel>Moderation</SidebarSectionLabel>
          <div className="space-y-0.5">
            {moderationNav.map((item) => (
              <SidebarNavLink key={item.href} {...item} active={isActive(item.href)} />
            ))}
          </div>
        </div>

        <div>
          <SidebarSectionLabel>Platform</SidebarSectionLabel>
          <div className="space-y-0.5">
            {platformNav.map((item) => (
              <SidebarNavLink key={item.href} {...item} active={isActive(item.href)} />
            ))}
          </div>
        </div>
      </nav>

      <SidebarFooter title="Admin" subtitle={email} />
    </aside>
  );
}
