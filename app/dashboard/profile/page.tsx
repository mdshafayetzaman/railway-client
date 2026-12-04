"use client";

import { UserRound } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const role = (user as { role?: string } | undefined)?.role || "passenger";

  const fields = [
    { label: "Full Name", value: user?.name || "Not provided" },
    { label: "Email Address", value: user?.email || "Not provided" },
    { label: "Role", value: role },
  ];

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-[rgba(255,255,255,0.6)] bg-[linear-gradient(135deg,rgba(11,27,47,0.97),rgba(20,45,75,0.95))] p-6 shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[rgba(249,115,22,0.12)] blur-3xl" aria-hidden="true" />
        <div className="relative flex items-center gap-4">
          {user?.image ? (
            <img src={user.image} alt="" className="h-16 w-16 rounded-2xl border border-white/15 object-cover ring-2 ring-[rgba(249,115,22,0.30)]" />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[rgba(255,255,255,0.08)] text-white ring-2 ring-[rgba(249,115,22,0.25)]">
              <UserRound className="h-7 w-7" aria-hidden="true" />
            </div>
          )}
          <div>
            <p className="text-sm font-medium text-white/50">Dashboard</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">Profile</h2>
            <p className="mt-1 text-sm text-white/55">Your account information</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[rgba(15,23,42,0.06)] bg-white p-6 shadow-sm">
        <h3 className="text-base font-semibold text-navy">Account Details</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {fields.map((f) => (
            <div key={f.label} className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
              <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">{f.label}</p>
              <p className="mt-1.5 text-sm font-medium capitalize text-slate-800">{f.value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
