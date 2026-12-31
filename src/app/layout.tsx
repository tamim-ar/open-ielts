import "./globals.css";
import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { getCurrentProfile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Open IELTS — free unlimited practice",
  description: "Open-source IELTS practice: unlimited mocks, drills, AI Writing & Speaking feedback, vocabulary, grammar and Bangla explanations. Free forever.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  return (
    <html lang="en">
      <body>
        <Shell isAdmin={profile?.role === "ADMIN"}>{children}</Shell>
      </body>
    </html>
  );
}
