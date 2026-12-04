"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Loader2, LogIn, TrainFront } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export default function SigninPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const rotateX = useSpring(useTransform(cardY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(cardX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 20,
  });

  function handleCardMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    cardX.set((event.clientX - rect.left) / rect.width - 0.5);
    cardY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleCardLeave() {
    cardX.set(0);
    cardY.set(0);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { error: signInError } = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/dashboard",
    });

    setLoading(false);

    if (signInError) {
      setError(signInError.message || "Unable to sign in. Please check your credentials.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[rgba(11,27,47,1)] px-4 py-10 sm:px-6 lg:px-8">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1800&q=80')",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(135deg,rgba(11,27,47,0.94),rgba(11,27,47,0.78),rgba(11,27,47,0.56))]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.22),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.10),transparent_30%)]"
        aria-hidden="true"
      />

      <motion.div
        aria-hidden="true"
        className="absolute -top-24 right-[-4rem] h-80 w-80 rounded-full bg-[rgba(249,115,22,0.20)] blur-3xl"
        animate={{ x: [0, -24, 0], y: [0, 24, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[-5rem] left-[-4rem] h-72 w-72 rounded-full bg-[rgba(255,255,255,0.10)] blur-3xl"
        animate={{ x: [0, 20, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center gap-10 lg:grid-cols-[1fr_minmax(0,460px)]">
        <motion.div
          initial={{ opacity: 0, y: 28, rotateX: -10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="hidden text-white lg:block [perspective:1200px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[rgba(255,255,255,0.10)] text-white ring-1 ring-[rgba(255,255,255,0.16)] backdrop-blur-sm">
              <TrainFront className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="leading-none">
              <p className="text-2xl font-bold tracking-tight">Railway</p>
              <p className="mt-1 text-[11px] font-medium tracking-[0.18em] text-[rgba(255,255,255,0.72)] uppercase">
                Ticket Booking
              </p>
            </div>
          </Link>

          <p className="mt-10 inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.08)] px-4 py-2 text-sm font-medium text-[rgba(255,255,255,0.92)] backdrop-blur-sm">
            <LogIn className="h-4 w-4 text-brand" aria-hidden="true" />
            Secure sign in
          </p>

          <h1 className="mt-6 max-w-xl text-4xl font-bold tracking-tight sm:text-5xl">
            Welcome back to your{" "}
            <span className="text-brand">railway journey</span>.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[rgba(226,232,240,0.92)]">
            Sign in to manage your bookings, check schedules, and continue your travel experience with ease.
          </p>

          <div className="mt-10 grid max-w-lg gap-4 sm:grid-cols-3">
            {[
              { label: "Your Bookings", value: "Manage" },
              { label: "Fast Access", value: "Quick" },
              { label: "Secure Login", value: "Safe" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + index * 0.1, duration: 0.5 }}
                className="rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.08)] p-4 backdrop-blur-sm"
              >
                <p className="text-lg font-semibold text-brand">{item.value}</p>
                <p className="mt-1 text-sm text-[rgba(226,232,240,0.88)]">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36, rotateX: -12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
          className="[perspective:1200px]"
        >
          <motion.div
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="rounded-3xl border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.96)] p-6 shadow-2xl shadow-[rgba(0,0,0,0.25)] backdrop-blur-md sm:p-8"
          >
            <div style={{ transform: "translateZ(28px)" }}>
              <Link href="/" className="mb-8 flex items-center justify-center gap-3 lg:hidden">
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

              <div className="mb-6 text-center lg:text-left">
                <h2 className="text-2xl font-bold tracking-tight text-navy">Sign in to your account</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Enter your details to access your dashboard and bookings.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-slate-700">Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-[rgba(249,115,22,0.15)]"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-slate-700">Password</span>
                  <input
                    type="password"
                    name="password"
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-[rgba(249,115,22,0.15)]"
                  />
                </label>

                {error ? (
                  <div className="rounded-lg border border-[rgba(239,68,68,0.25)] bg-[rgba(254,242,242,1)] px-3 py-2 text-sm text-[rgba(185,28,28,1)]" role="alert">
                    {error}
                  </div>
                ) : null}

                <Button
                  type="submit"
                  disabled={loading}
                  className="h-11 w-full rounded-xl bg-brand text-white shadow-lg shadow-[rgba(249,115,22,0.28)] hover:bg-brand-hover"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
                  Sign in
                </Button>
              </form>

              <p className="mt-6 text-center text-sm text-slate-600 lg:text-left">
                Don&apos;t have an account?{" "}
                <Link href="/signup" className="font-medium text-brand hover:text-brand-hover">
                  Sign up
                </Link>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
