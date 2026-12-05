"use client";

import { usePathname } from "next/navigation";
import {
  Layers,
  Users,
  CalendarDays,
  Calendar,
  FileText,
  Megaphone,
  Store,
} from "lucide-react";
import {
  SidebarFooter,
  SidebarLogo,
  SidebarNavLink,
  SidebarSectionLabel,
  SidebarWaves,
} from "@/components/layout/SidebarDecor";

const inventoryNav = [
  { href: "/owner/imd", label: "IMD Overview", icon: Megaphone },
  { href: "/owner/imd/ad-spaces", label: "Ad Spaces", icon: Layers },
  { href: "/owner/imd/clients", label: "Clients", icon: Users },
  { href: "/owner/imd/bookings", label: "Bookings", icon: CalendarDays },
  { href: "/owner/imd/calendar", label: "Calendar", icon: Calendar },
  { href: "/owner/imd/invoices", label: "Invoices", icon: FileText },
];

const marketplaceNav = [
  { href: "/owner/marketplace", label: "List on Marketplace", icon: Store },
];

export function OwnerSidebar({
  organizationName,
  userEmail,
}: {
  organizationName: string;
  userEmail: string;
}) {
  const pathname = usePathname();
  const profileActive = pathname.startsWith("/owner/profile");

  const isActive = (href: string) =>
    href === "/owner/imd"
      ? pathname === "/owner/imd"
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <aside className="dashboard-sidebar-pane flex h-screen w-64 shrink-0 flex-col text-white">
      <SidebarWaves />
      <SidebarLogo caption="Owner OS" />

      <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto px-3 pb-3 pt-2">
        <div>
          <SidebarSectionLabel>Inventory Management</SidebarSectionLabel>
          <div className="space-y-0.5">
            {inventoryNav.map((item) => (
              <SidebarNavLink key={item.href} {...item} active={isActive(item.href)} />
            ))}
          </div>
        </div>

        <div>
          <SidebarSectionLabel>Marketplace</SidebarSectionLabel>
          <div className="space-y-0.5">
            {marketplaceNav.map((item) => (
              <SidebarNavLink key={item.href} {...item} active={isActive(item.href)} />
            ))}
          </div>
        </div>
      </nav>

      <SidebarFooter
        title={organizationName}
        subtitle={userEmail}
        href="/owner/profile/edit"
        active={profileActive}
      />
    </aside>
  );
}
