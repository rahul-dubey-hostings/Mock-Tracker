import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Banking Examinations Master Tracker", description: "A local-first command center for banking aspirants" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
