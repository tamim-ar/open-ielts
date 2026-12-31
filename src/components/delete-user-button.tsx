"use client";
import { Trash2 } from "lucide-react";

/** Delete with a confirmation dialog. Server action re-checks ADMIN + not-self. */
export function DeleteUserButton({ userId, email, action }: {
  userId: string; email: string;
  action: (formData: FormData) => Promise<void>;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(
          `Delete user ${email}?\n\nThis deletes their app profile, attempts, answers, vocabulary progress and contributions. ` +
          `Their Neon Auth login account remains — if they sign in again, a fresh STUDENT profile is created ` +
          `(ADMIN only if their email is in ADMIN_EMAILS).\n\nThis cannot be undone.`
        )) e.preventDefault();
      }}
    >
      <input type="hidden" name="userId" value={userId} />
      <button type="submit" className="btn bg-white px-4 py-1.5 text-rose-700 ring-1 ring-rose-200 hover:bg-rose-50">
        <Trash2 size={14} /> Delete
      </button>
    </form>
  );
}
