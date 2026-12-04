import { Ticket } from "lucide-react";

export default function BookingsPage() {
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-[rgba(255,255,255,0.6)] bg-[linear-gradient(135deg,rgba(11,27,47,0.97),rgba(20,45,75,0.95))] p-6 shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[rgba(249,115,22,0.12)] blur-3xl" aria-hidden="true" />
        <div className="relative flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[rgba(249,115,22,0.15)] text-brand ring-1 ring-[rgba(249,115,22,0.25)]">
            <Ticket className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-medium text-white/50">Dashboard</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">My Bookings</h2>
            <p className="mt-2 text-sm text-white/55">Your booking history and upcoming trips will appear here.</p>
          </div>
        </div>
      </section>
      <div className="rounded-2xl border border-[rgba(15,23,42,0.06)] bg-white p-12 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <Ticket className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-navy">No bookings yet</h3>
        <p className="mt-1 text-sm text-slate-500">Booking features will be available soon.</p>
      </div>
    </div>
  );
}
