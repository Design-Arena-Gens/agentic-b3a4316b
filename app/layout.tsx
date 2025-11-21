import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tech Mentor - Your AI-Powered Learning Roadmap",
  description: "Get personalized learning paths for coding, AI, ML, and robotics",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
