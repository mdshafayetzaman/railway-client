"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Shield,
  Ticket,
  TrainFront,
  UserRound,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/bookings", label: "My Bookings", icon: Ticket },
  { href: "/dashboard/profile", label: "Profile", icon: UserRound },
];

const adminItems = [
  { href: "/dashboard/users", label: "User Roles", icon: Shield },
];

function UserAvatar({ name, image }: { name?: string | null; image?: string | null }) {
  if (image) {
    return (
      <img
        src={image}
        alt={name ? `${name} profile picture` : "Profile picture"}
        className="h-10 w-10 rounded-full border border-white/15 object-cover ring-2 ring-[rgba(249,115,22,0.25)]"
      />
    );
  }
  const initial = name?.trim()?.charAt(0)?.toUpperCase();
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[rgba(255,255,255,0.10)] text-sm font-semibold text-white ring-2 ring-[rgba(249,115,22,0.20)]">
      {initial || <UserRound className="h-4 w-4" aria-hidden="true" />}
    </div>
  );
}

function NavLink({
  href,
  label,
  icon: Icon,
  active,
  onClick,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={[
        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
        active
          ? "bg-[rgba(249,115,22,0.16)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          : "text-white/70 hover:bg-[rgba(255,255,255,0.06)] hover:text-white",
      ].join(" ")}
    >
      {active ? <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-brand" /> : null}
      <Icon className={["h-4 w-4 transition-colors", active ? "text-brand" : "text-white/55 group-hover:text-white/80"].join(" ")} aria-hidden />
      {label}
    </Link>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const role = (user as { role?: string } | undefined)?.role || "passenger";

  useEffect(() => {
    if (!isPending && !user) router.push("/signin");
  }, [isPending, user, router]);

  async function handleSignOut() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[rgb(8,18,32)]">
        <div className="flex items-center gap-3 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-6 py-4 backdrop-blur-xl">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-brand" aria-hidden="true" />
          <p className="text-sm font-medium text-white/70">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const sidebarContent = (
    <>
      <div className="px-5 py-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(249,115,22,1),rgba(234,106,12,1))] text-white shadow-lg shadow-[rgba(249,115,22,0.35)]">
            <TrainFront className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-none">
            <p className="text-lg font-bold tracking-tight text-white">Railway</p>
            <p className="mt-1 text-[10px] font-medium tracking-[0.2em] text-white/45 uppercase">Control Panel</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2">
        <p className="px-3 pb-2 text-[11px] font-semibold tracking-[0.16em] text-white/35 uppercase">Main</p>
        {navItems.map((item) => (
          <NavLink key={item.href} {...item} active={pathname === item.href} onClick={() => setMobileOpen(false)} />
        ))}

        <div className="pt-5">
          <p className="px-3 pb-2 text-[11px] font-semibold tracking-[0.16em] text-white/35 uppercase">Admin</p>
          {adminItems.map((item) => (
            <NavLink key={item.href} {...item} active={pathname === item.href} onClick={() => setMobileOpen(false)} />
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-4">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-white/45 uppercase">
            <Shield className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            Current Role
          </div>
          <p className="mt-2 text-sm font-semibold capitalize text-white">{role}</p>
          <p className="mt-1 text-xs leading-relaxed text-white/45">Role-based access controls will be enabled in future updates.</p>
        </div>
      </nav>

      <div className="border-t border-[rgba(255,255,255,0.08)] p-4">
        <div className="mb-3 flex items-center gap-3 rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.04)] px-3 py-3">
          <UserAvatar name={user.name} image={user.image} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{user.name || "User"}</p>
            <p className="truncate text-xs text-white/45">{user.email}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start rounded-xl text-white/70 hover:bg-[rgba(255,255,255,0.08)] hover:text-white"
          onClick={handleSignOut}
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign out
        </Button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[rgb(241,245,249)] lg:flex">
      {/* TODO: Add server-side route protection (middleware/auth guard) for /dashboard. */}
      <aside className="hidden w-[280px] shrink-0 flex-col border-r border-[rgba(255,255,255,0.06)] bg-[linear-gradient(180deg,rgba(11,27,47,1)_0%,rgba(15,35,60,1)_100%)] lg:flex">
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {mobileOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[rgba(2,6,23,0.55)] backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="absolute inset-y-0 left-0 flex w-[280px] max-w-[85vw] flex-col bg-[linear-gradient(180deg,rgba(11,27,47,1)_0%,rgba(15,35,60,1)_100%)] shadow-2xl"
            >
              <button
                type="button"
                className="absolute top-4 right-4 rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
                onClick={() => setMobileOpen(false)}
                aria-label="Close sidebar"
              >
                <X className="h-5 w-5" />
              </button>
              {sidebarContent}
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-[rgba(15,23,42,0.06)] bg-[rgba(255,255,255,0.82)] backdrop-blur-xl">
          <div className="flex h-[72px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl text-slate-700 hover:bg-slate-100 lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Open sidebar"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div>
                <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">Dashboard</p>
                <h1 className="text-lg font-semibold tracking-tight text-navy sm:text-xl">
                  {user.name || "Welcome"}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden rounded-full border border-[rgba(249,115,22,0.20)] bg-[rgba(249,115,22,0.08)] px-3 py-1.5 text-xs font-semibold capitalize text-brand sm:inline-flex">
                {role}
              </span>
              {user.image ? (
                <img
                  src={user.image}
                  alt={user.name ? `${user.name} profile picture` : "Profile picture"}
                  className="h-10 w-10 rounded-full border border-slate-200 object-cover shadow-sm"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-sm font-semibold text-navy shadow-sm">
                  {user.name?.trim()?.charAt(0)?.toUpperCase() || <UserRound className="h-4 w-4" aria-hidden="true" />}
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="relative flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.06),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(11,27,47,0.04),transparent_50%)]" aria-hidden="true" />
          <div className="relative">{children}</div>
        </main>
      </div>
    </div>
  );
}
