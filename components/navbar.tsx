"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, LayoutDashboard, Menu, TrainFront, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Find Trains", href: "#find-trains" },
  { label: "Routes", href: "#routes" },
  { label: "About", href: "#about" },
];

function UserAvatar({ name, image }: { name?: string | null; image?: string | null }) {
  if (image) {
    return (
      <img
        src={image}
        alt={name ? `${name} profile picture` : "Profile picture"}
        className="h-9 w-9 rounded-full border border-slate-200 object-cover"
      />
    );
  }

  const initial = name?.trim()?.charAt(0)?.toUpperCase();
  return (
    <div
      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-sm font-semibold text-navy"
      aria-label={name ? `${name} profile placeholder` : "Profile placeholder"}
    >
      {initial || <UserRound className="h-4 w-4" aria-hidden="true" />}
    </div>
  );
}

export function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  async function handleSignOut() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/95 shadow-sm backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white shadow-md shadow-navy/20">
            <TrainFront className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="leading-none">
            <p className="text-xl font-bold tracking-tight text-navy">Railway</p>
            <p className="mt-0.5 text-[11px] font-medium tracking-[0.18em] text-slate-500 uppercase">
              Ticket Booking
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <div className="h-9 w-28 animate-pulse rounded-lg bg-slate-100" aria-hidden="true" />
          ) : user ? (
            <>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy"
              >
                <UserAvatar name={user.name} image={user.image} />
                <span className="max-w-[140px] truncate">{user.name || "User"}</span>
              </Link>
              <Button
                asChild
                variant="ghost"
                className="text-navy hover:bg-slate-100 hover:text-navy"
              >
                <Link href="/dashboard">
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  Dashboard
                </Link>
              </Button>
              <Button
                variant="outline"
                className="border-slate-300 text-navy hover:bg-slate-50"
                onClick={handleSignOut}
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Button
                asChild
                variant="ghost"
                className="text-navy hover:bg-slate-100 hover:text-navy"
              >
                <Link href="/signin">Login</Link>
              </Button>
              <Button asChild className="bg-brand text-white shadow-md shadow-orange-500/20 hover:bg-brand-hover">
                <Link href="/signup">Get Started</Link>
              </Button>
            </>
          )}
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-navy hover:bg-slate-100"
                aria-label="Open navigation menu"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] border-slate-200 bg-white p-0">
              <SheetHeader className="border-b border-slate-100 px-6 py-5 text-left">
                <SheetTitle className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white">
                    <TrainFront className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-lg font-bold text-navy">Railway</span>
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col px-6 py-6">
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.label}>
                      <Link
                        href={link.href}
                        className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-orange-50 hover:text-brand"
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-6">
                  {isPending ? (
                    <div className="h-10 w-full animate-pulse rounded-lg bg-slate-100" aria-hidden="true" />
                  ) : user ? (
                    <>
                      <div className="flex items-center gap-3 rounded-lg bg-slate-50 px-3 py-3">
                        <UserAvatar name={user.name} image={user.image} />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-navy">{user.name || "User"}</p>
                          <p className="truncate text-xs text-slate-500">{user.email}</p>
                        </div>
                      </div>
                      <SheetClose asChild>
                        <Button
                          asChild
                          variant="outline"
                          className="w-full border-slate-300 text-navy hover:bg-slate-50"
                        >
                          <Link href="/dashboard">
                            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                            Dashboard
                          </Link>
                        </Button>
                      </SheetClose>
                      <SheetClose asChild>
                        <Button
                          variant="outline"
                          className="w-full border-slate-300 text-navy hover:bg-slate-50"
                          onClick={handleSignOut}
                        >
                          <LogOut className="h-4 w-4" aria-hidden="true" />
                          Sign out
                        </Button>
                      </SheetClose>
                    </>
                  ) : (
                    <>
                      <SheetClose asChild>
                        <Button
                          asChild
                          variant="outline"
                          className="w-full border-slate-300 text-navy hover:bg-slate-50"
                        >
                          <Link href="/signin">Login</Link>
                        </Button>
                      </SheetClose>
                      <SheetClose asChild>
                        <Button asChild className="w-full bg-brand text-white hover:bg-brand-hover">
                          <Link href="/signup">Get Started</Link>
                        </Button>
                      </SheetClose>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
