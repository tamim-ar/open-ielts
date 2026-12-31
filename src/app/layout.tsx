import "./globals.css";
import type { Metadata } from "next";
import { Shell } from "@/components/shell";

export const metadata: Metadata = {
  title: "Open IELTS — free unlimited practice",
  description: "Open-source IELTS practice: unlimited mocks, drills, AI Writing & Speaking feedback, vocabulary, grammar and Bangla explanations. Free forever.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
