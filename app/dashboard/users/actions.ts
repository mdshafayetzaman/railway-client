"use server";

import { revalidatePath } from "next/cache";
import { ObjectId } from "mongodb";
import { db } from "@/lib/mongodb";

const ALLOWED_ROLES = ["passenger", "operator", "admin"] as const;
export type UserRole = (typeof ALLOWED_ROLES)[number];

export async function updateUserRole(userId: string, role: UserRole) {
  if (!ALLOWED_ROLES.includes(role)) {
    return { error: "Invalid role." };
  }

  try {
    const filter = ObjectId.isValid(userId)
      ? { _id: new ObjectId(userId) }
      : { _id: userId };
    const result = await db.collection("user").updateOne(
      filter as any,
      { $set: { role } }
    );

    if (!result.matchedCount) {
      return { error: "User not found." };
    }

    revalidatePath("/dashboard/users");
    return { success: true };
  } catch (error) {
    console.error("updateUserRole error", error);
    return { error: "Failed to update role." };
  }
}
