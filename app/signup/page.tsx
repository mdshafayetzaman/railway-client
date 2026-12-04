"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Loader2, ShieldCheck, TrainFront } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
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

    const { error: signUpError } = await authClient.signUp.email({
      name,
      email,
      password,
      callbackURL: "/",
    });

    setLoading(false);

    if (signUpError) {
      setError(signUpError.message || "Unable to create account. Please try again.");
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-navy px-4 py-10 sm:px-6 lg:px-8">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1800&q=80')",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-navy/92 via-navy/78 to-navy/55"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.18),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)]"
        aria-hidden="true"
      />

      <motion.div
        aria-hidden="true"
        className="absolute -top-20 -left-16 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl"
        animate={{ x: [0, -24, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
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
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 backdrop-blur-sm">
              <TrainFront className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="leading-none">
              <p className="text-2xl font-bold tracking-tight">Railway</p>
              <p className="mt-1 text-[11px] font-medium tracking-[0.18em] text-white/70 uppercase">
                Ticket Booking
              </p>
            </div>
          </Link>

          <p className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4 text-brand" aria-hidden="true" />
            Secure account creation
          </p>

          <h1 className="mt-6 max-w-xl text-4xl font-bold tracking-tight sm:text-5xl">
            Start your journey with a{" "}
            <span className="text-brand">modern railway account</span>.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-200">
            Create your passenger account to book tickets, manage trips, and enjoy a smoother railway experience across Bangladesh.
          </p>

          <div className="mt-10 grid max-w-lg gap-4 sm:grid-cols-3">
            {[
              { label: "Fast Booking", value: "Quick" },
              { label: "Secure Access", value: "Safe" },
              { label: "Default Role", value: "Passenger" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + index * 0.1, duration: 0.5 }}
                className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm"
              >
                <p className="text-lg font-semibold text-brand">{item.value}</p>
                <p className="mt-1 text-sm text-slate-200">{item.label}</p>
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
            className="rounded-3xl border border-white/15 bg-white/95 p-6 shadow-2xl shadow-black/20 backdrop-blur-md sm:p-8"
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
                <h2 className="text-2xl font-bold tracking-tight text-navy">Create your account</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Sign up to book and manage your railway tickets.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-slate-700">Full name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-orange-100"
                  />
                </label>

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
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-orange-100"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-slate-700">Password</span>
                  <input
                    type="password"
                    name="password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-orange-100"
                  />
                  <span className="text-xs text-slate-500">Must be at least 8 characters.</span>
                </label>

                {error ? (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                    {error}
                  </div>
                ) : null}

                <Button
                  type="submit"
                  disabled={loading}
                  className="h-11 w-full rounded-xl bg-brand text-white shadow-lg shadow-orange-500/25 hover:bg-brand-hover"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
                  Create account
                </Button>
              </form>

              <p className="mt-6 text-center text-sm text-slate-600 lg:text-left">
                Already have an account?{" "}
                <Link href="/signin" className="font-medium text-brand hover:text-brand-hover">
                  Sign in
                </Link>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
