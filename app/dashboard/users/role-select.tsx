"use client";

import { useState, useTransition } from "react";
import { Check, Loader2 } from "lucide-react";
import { updateUserRole, type UserRole } from "./actions";

const roles: UserRole[] = ["passenger", "operator", "admin"];

const roleColors: Record<UserRole, string> = {
  passenger: "bg-slate-100 text-slate-700 border-slate-200",
  operator: "bg-[rgba(59,130,246,0.10)] text-[rgb(37,99,235)] border-[rgba(59,130,246,0.20)]",
  admin: "bg-[rgba(249,115,22,0.10)] text-brand border-[rgba(249,115,22,0.20)]",
};

export function RoleSelect({ userId, currentRole }: { userId: string; currentRole: string }) {
  const [role, setRole] = useState<UserRole>(
    roles.includes(currentRole as UserRole) ? (currentRole as UserRole) : "passenger"
  );
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleChange(nextRole: UserRole) {
    setRole(nextRole);
    setMessage(null);
    startTransition(async () => {
      const result = await updateUserRole(userId, nextRole);
      if (result?.error) { setMessage(result.error); return; }
      setMessage("Saved");
      setTimeout(() => setMessage(null), 2000);
    });
  }

  return (
    <div className="flex items-center gap-2.5">
      <select
        value={role}
        disabled={isPending}
        onChange={(e) => handleChange(e.target.value as UserRole)}
        className={`h-9 rounded-lg border px-3 text-xs font-semibold capitalize outline-none transition-all focus:ring-4 focus:ring-[rgba(249,115,22,0.10)] disabled:opacity-60 ${roleColors[role]}`}
        aria-label="Select user role"
      >
        {roles.map((r) => (
          <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
        ))}
      </select>
      {isPending ? <Loader2 className="h-4 w-4 animate-spin text-brand" aria-hidden="true" /> : null}
      {message === "Saved" ? <span className="flex items-center gap-1 text-xs text-emerald-600"><Check className="h-3 w-3" />Saved</span> : null}
      {message && message !== "Saved" ? <span className="text-xs text-red-500">{message}</span> : null}
    </div>
  );
}
