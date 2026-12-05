import Link from "next/link";
import { Heart, ShoppingCart, User } from "lucide-react";
import { getRoleHomePath, getSession } from "@/lib/auth/session";
import { AccountMenu } from "@/components/layout/AccountMenu";
import { AdvertiserNav } from "@/components/marketplace/AdvertiserNav";
import { countCartItems } from "@/lib/services/cart.service";
import { countWishlistItems } from "@/lib/services/wishlist.service";

const linkBase =
  "group relative inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-display text-[15px] font-bold tracking-tight text-[#26246e] transition-all duration-300 hover:-translate-y-px hover:shadow-sm";
const dotBase = "h-2 w-2 rounded-full shadow-[0_0_0_3px] transition-transform duration-300 group-hover:scale-125";

const navLinks = [
  {
    href: "/#billboards",
    label: "Browse Billboards",
    hover: "hover:bg-[#4C4BFF]/10 hover:text-[#4C4BFF]",
    dot: "bg-[#4C4BFF] shadow-[#4C4BFF]/20",
  },
  {
    href: "/#vehicle-ads",
    label: "Vehicle Ads",
    hover: "hover:bg-[#8C47EE]/10 hover:text-[#8C47EE]",
    dot: "bg-[#8C47EE] shadow-[#8C47EE]/20",
  },
  {
    href: "/#mall-ads",
    label: "Mall Ads",
    hover: "hover:bg-[#E647A7]/10 hover:text-[#E647A7]",
    dot: "bg-[#E647A7] shadow-[#E647A7]/20",
  },
  {
    href: "/map",
    label: "Map",
    hover: "hover:bg-[#FF8C3A]/[0.12] hover:text-[#e8711f]",
    dot: "bg-[#FF8C3A] shadow-[#FF8C3A]/25",
  },
  {
    href: "/#about",
    label: "About",
    hover: "hover:bg-[#4C4BFF]/10 hover:text-[#4C4BFF]",
    dot: "bg-gradient-to-br from-[#4C4BFF] to-[#FF8C3A] shadow-[#E647A7]/20",
  },
];

const iconBase = "rounded-xl p-2 transition duration-300 hover:-translate-y-0.5";
const heartClass = `${iconBase} text-[#E647A7] hover:bg-[#E647A7]/10`;
const cartClass = `${iconBase} text-[#4C4BFF] hover:bg-[#4C4BFF]/10`;
const userClass = `${iconBase} text-[#8C47EE] hover:bg-[#8C47EE]/10`;

export async function PublicNav() {
  const session = await getSession();
  const advertiserOrgId =
    session?.role === "advertiser" && session.organizationId ? session.organizationId : null;
  const staffDashboard =
    session && (session.role === "owner" || session.role === "admin")
      ? getRoleHomePath(session.role)
      : null;
  const [wishlistCount, cartCount] = advertiserOrgId
    ? await Promise.all([
        countWishlistItems(advertiserOrgId),
        countCartItems(advertiserOrgId),
      ])
    : [0, 0];

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 w-full bg-gradient-to-r from-[#E9EBFF] via-white to-[#FFF1E6] shadow-md shadow-[#4C4BFF]/10 backdrop-blur"
        suppressHydrationWarning
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#4C4BFF] via-[#E647A7] to-[#FF8C3A]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link
              href="/"
              className="tabellone-logo-strip tabellone-logo-strip-quiet inline-flex items-center px-3 py-1 transition-opacity duration-300 hover:opacity-80"
            >
              <span className="tabellone-gradient w-fit text-3xl font-bold leading-none">tabellone</span>
            </Link>
            <nav className="hidden items-center gap-1 rounded-full bg-white/70 p-1 shadow-[0_4px_20px_-6px_rgba(76,75,255,0.25)] ring-1 ring-[#4C4BFF]/15 backdrop-blur md:flex">
              {navLinks.map(({ href, label, hover, dot }) => {
                const content = (
                  <>
                    <span className={`${dotBase} ${dot}`} aria-hidden="true" />
                    {label}
                  </>
                );
                return href.startsWith("/#") ? (
                  <a key={href} href={href} className={`${linkBase} ${hover}`}>
                    {content}
                  </a>
                ) : (
                  <Link key={href} href={href} className={`${linkBase} ${hover}`}>
                    {content}
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center gap-3">
              {advertiserOrgId ? (
                <AdvertiserNav
                  initialWishlistCount={wishlistCount}
                  initialCartCount={cartCount}
                />
              ) : (
                <>
                  <div className="hidden items-center gap-1 sm:flex">
                    <Link href="/wishlist" aria-label="Wishlist" className={heartClass}>
                      <Heart className="h-5 w-5" />
                    </Link>
                    <Link href="/cart" aria-label="Cart" className={cartClass}>
                      <ShoppingCart className="h-5 w-5" />
                    </Link>
                    {staffDashboard ? (
                      <AccountMenu dashboardHref={staffDashboard} />
                    ) : (
                      <Link href="/login" aria-label="Account" className={userClass}>
                        <User className="h-5 w-5" />
                      </Link>
                    )}
                  </div>
                  <Link
                    href="/register/advertiser"
                    className="rounded-xl bg-gradient-to-r from-[#4C4BFF] to-[#8C47EE] px-4 py-2 font-semibold text-white shadow-md shadow-[#4C4BFF]/30 transition hover:-translate-y-0.5 hover:from-[#3d3ce8] hover:to-[#7a3cd9]"
                  >
                    I am Advertiser
                  </Link>
                  <Link
                    href="/register/owner"
                    className="hidden rounded-xl border border-[#FF8C3A]/50 bg-white/80 px-4 py-2 font-semibold text-orange-600 shadow-sm transition hover:-translate-y-0.5 hover:border-[#FF8C3A] hover:bg-orange-50 sm:inline-block"
                  >
                    I am Owner
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
      <div className="h-16 shrink-0" aria-hidden="true" />
    </>
  );
}
