"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Shield, Ticket, UserRound } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const statMeta = [
  { key: "role", label: "Account Role", icon: Shield, color: "rgba(249,115,22,0.12)", iconColor: "text-brand" },
  { key: "bookings", label: "Total Bookings", icon: Ticket, color: "rgba(59,130,246,0.10)", iconColor: "text-[rgb(59,130,246)]" },
  { key: "trips", label: "Upcoming Trips", icon: CalendarDays, color: "rgba(16,185,129,0.10)", iconColor: "text-[rgb(16,185,129)]" },
];

export default function DashboardPage() {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const role = (user as { role?: string } | undefined)?.role || "passenger";

  const values: Record<string, string> = { role, bookings: "0", trips: "0" };
  const descs: Record<string, string> = {
    role: "Your current access level",
    bookings: "Booking features coming next",
    trips: "Scheduled journeys ahead",
  };

  return (
    <div className="space-y-6">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden rounded-3xl border border-[rgba(255,255,255,0.6)] bg-[linear-gradient(135deg,rgba(11,27,47,0.97),rgba(20,45,75,0.95))] p-6 shadow-lg sm:p-8"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[rgba(249,115,22,0.15)] blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[rgba(255,255,255,0.05)] blur-2xl" aria-hidden="true" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {user?.image ? (
              <img
                src={user.image}
                alt={user.name ? `${user.name} profile picture` : "Profile picture"}
                className="h-16 w-16 rounded-2xl border border-white/15 object-cover ring-2 ring-[rgba(249,115,22,0.30)]"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[rgba(255,255,255,0.08)] text-white ring-2 ring-[rgba(249,115,22,0.25)]">
                <UserRound className="h-7 w-7" aria-hidden="true" />
              </div>
            )}
            <div>
              <p className="text-sm font-medium text-white/55">Welcome back</p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {user?.name || "User"}
              </h2>
              <p className="mt-1 text-sm text-white/55">{user?.email}</p>
            </div>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[rgba(249,115,22,0.30)] bg-[rgba(249,115,22,0.15)] px-4 py-1.5 text-xs font-semibold capitalize text-[rgba(251,146,60,1)]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {role}
          </span>
        </div>
      </motion.section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {statMeta.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
              className="group rounded-2xl border border-[rgba(15,23,42,0.06)] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105"
                  style={{ backgroundColor: stat.color }}
                >
                  <Icon className={`h-[18px] w-[18px] ${stat.iconColor}`} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 text-2xl font-bold capitalize tracking-tight text-navy">{values[stat.key]}</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                {descs[stat.key]}
                <ArrowUpRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
              </p>
            </motion.div>
          );
        })}
      </section>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.3 }}
        className="rounded-2xl border border-[rgba(15,23,42,0.06)] bg-white p-6 shadow-sm"
      >
        <h3 className="text-lg font-semibold tracking-tight text-navy">Getting started</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Your dashboard is ready for role-based features. Passengers, operators, and admins will see tailored tools and views here as the platform grows.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {["Browse trains & book tickets", "Manage your profile & preferences", "Track bookings & travel history"].map((tip, i) => (
            <div key={i} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[rgba(249,115,22,0.12)] text-[10px] font-bold text-brand">{i + 1}</span>
              <p className="text-sm text-slate-600">{tip}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
