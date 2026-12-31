import type { Profile } from "@/lib/profile";

const bands = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
export function ProfileForm({ profile, action, submitLabel }: {
  profile: Profile | null;
  action: (formData: FormData) => Promise<void>;
  submitLabel: string;
}) {
  const date = profile?.examDate ? new Date(profile.examDate).toISOString().slice(0, 10) : "";
  const label = "block text-sm font-semibold text-zinc-700";
  const input = "input mt-1.5 w-full";
  return (
    <form action={action} className="card space-y-5 p-6">
      <div>
        <span className={label}>Exam type</span>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {([["ACADEMIC", "Academic"], ["GENERAL_TRAINING", "General Training"]] as const).map(([v, t]) => (
            <label key={v} className="flex cursor-pointer items-center gap-2 rounded-2xl bg-zinc-50 p-3 ring-1 ring-zinc-200 has-checked:bg-emerald-50 has-checked:ring-emerald-500">
              <input type="radio" name="examType" value={v} defaultChecked={(profile?.examType ?? "ACADEMIC") === v} className="accent-emerald-700" />
              <span className="text-sm font-medium">{t}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>Target band
          <select name="targetBand" required defaultValue={profile?.targetBand ?? 7.5} className={input}>
            {bands.map((b) => <option key={b} value={b}>{b.toFixed(1)}</option>)}
          </select>
        </label>
        <label className={label}>Exam date
          <input type="date" name="examDate" required defaultValue={date} className={input} />
        </label>
        <label className={label}>Daily study minutes
          <select name="dailyMinutes" defaultValue={profile?.dailyMinutes ?? 30} className={input}>
            {[15, 30, 45, 60, 90, 120].map((m) => <option key={m} value={m}>{m} min / day</option>)}
          </select>
        </label>
        <label className={label}>Explanation language
          <select name="language" defaultValue={profile?.language ?? "en"} className={input}>
            <option value="en">English</option>
            <option value="bn">বাংলা (Bangla)</option>
          </select>
        </label>
      </div>
      <button type="submit" className="btn w-full bg-pine-900 py-3 text-white">{submitLabel}</button>
    </form>
  );
}
