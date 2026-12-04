import { Shield } from "lucide-react";
import { db } from "@/lib/mongodb";
import { RoleSelect } from "./role-select";

export const dynamic = "force-dynamic";

type UserDoc = {
  _id: unknown;
  name?: string;
  email?: string;
  image?: string | null;
  role?: string;
};

export default async function UsersRolesPage() {
  let users: UserDoc[] = [];
  let loadError: string | null = null;

  try {
    users = (await db
      .collection("user")
      .find({}, { projection: { name: 1, email: 1, image: 1, role: 1 } })
      .sort({ email: 1 })
      .toArray()) as UserDoc[];
  } catch (error) {
    console.error("Failed to load users", error);
    loadError = "Unable to load users. Check your MongoDB connection.";
  }

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-[rgba(255,255,255,0.6)] bg-[linear-gradient(135deg,rgba(11,27,47,0.97),rgba(20,45,75,0.95))] p-6 shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[rgba(249,115,22,0.12)] blur-3xl" aria-hidden="true" />
        <div className="relative flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[rgba(249,115,22,0.15)] text-brand ring-1 ring-[rgba(249,115,22,0.25)]">
            <Shield className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-medium text-white/50">Admin</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">User Roles</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/55">
              Manage user access levels. New accounts default to passenger. This page is not admin-restricted yet.
            </p>
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[rgba(15,23,42,0.06)] bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-4">
          <p className="text-sm font-medium text-slate-500">
            {loadError ? "—" : `${users.length} user${users.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead>
              <tr className="bg-slate-50/70">
                <th className="px-6 py-3.5 text-left text-xs font-semibold tracking-wide text-slate-500 uppercase">User</th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold tracking-wide text-slate-500 uppercase">Email</th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold tracking-wide text-slate-500 uppercase">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {loadError ? (
                <tr>
                  <td colSpan={3} className="px-6 py-10 text-center text-sm text-red-500">{loadError}</td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-10 text-center text-sm text-slate-400">No users found.</td>
                </tr>
              ) : (
                users.map((user) => {
                  const id = String(user._id);
                  const role = user.role || "passenger";
                  return (
                    <tr key={id} className="transition-colors hover:bg-slate-50/50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {user.image ? (
                            <img src={user.image} alt="" className="h-9 w-9 rounded-full border border-slate-200 object-cover" />
                          ) : (
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(11,27,47,0.08),rgba(249,115,22,0.10))] text-xs font-bold text-navy">
                              {(user.name || user.email || "U").charAt(0).toUpperCase()}
                            </div>
                          )}
                          <span className="text-sm font-medium text-slate-800">{user.name || "Unnamed user"}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{user.email || "—"}</td>
                      <td className="px-6 py-4">
                        <RoleSelect userId={id} currentRole={role} />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
