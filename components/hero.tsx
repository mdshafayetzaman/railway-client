"use client";

import { CalendarDays, MapPin, Search, TrainFront } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import type { MouseEvent } from "react";

export function Hero() {
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const rotateX = useSpring(useTransform(cardY, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(cardX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  function handleCardMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    cardX.set(x);
    cardY.set(y);
  }

  function handleCardLeave() {
    cardX.set(0);
    cardY.set(0);
  }

  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1600&q=80')",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/45"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-navy/20"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-16 sm:px-6 md:min-h-[620px] lg:px-8 lg:py-20">
        <div className="w-full max-w-4xl [perspective:1200px]">
          <motion.div
            initial={{ opacity: 0, y: 24, rotateX: -12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm">
              <TrainFront className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>Reliable Railway Travel Across Bangladesh</span>
            </div>

            <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Journey{" "}
              <span className="text-brand">Starts Here.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Book train tickets easily and travel comfortably across Bangladesh.
            </p>
          </motion.div>

          <motion.div
            id="find-trains"
            initial={{ opacity: 0, y: 40, rotateX: -10, z: -40 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, z: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="mt-10 rounded-2xl border border-white/10 bg-white/95 p-4 shadow-2xl shadow-black/20 backdrop-blur-sm sm:p-6"
          >
            <div
              className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_auto]"
              style={{ transform: "translateZ(24px)" }}
            >
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-navy">From</span>
                <div className="relative">
                  <MapPin
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-brand"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    name="from"
                    placeholder="Departure station"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pr-4 pl-10 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-orange-100"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-navy">To</span>
                <div className="relative">
                  <MapPin
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-brand"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    name="to"
                    placeholder="Arrival station"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pr-4 pl-10 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-orange-100"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-navy">
                  Journey Date
                </span>
                <div className="relative">
                  <CalendarDays
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-brand"
                    aria-hidden="true"
                  />
                  <input
                    type="date"
                    name="journeyDate"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pr-4 pl-10 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-orange-100"
                  />
                </div>
              </label>

              <div className="flex items-end">
                <Button
                  type="button"
                  className="h-12 w-full rounded-xl bg-brand px-8 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-xl hover:shadow-orange-500/30 xl:w-auto"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Search Trains
                </Button>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-500" style={{ transform: "translateZ(16px)" }}>
              Find available trains, compare schedules, and book your seat in minutes.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
