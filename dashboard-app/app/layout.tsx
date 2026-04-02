import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "M2M Dashboard",
  description: "Machine-to-machine authentication demo with Clerk",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} bg-zinc-950 text-zinc-100 antialiased`}
      >
        {children}
        <a
          href="https://go.clerk.com/sonny"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed top-4 right-4 z-50 flex items-center gap-2.5 rounded-full bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(147,51,234,0.5)] transition-all hover:bg-purple-500 hover:shadow-[0_0_30px_rgba(147,51,234,0.7)] animate-pulse"
        >
          Sign up here
          <span className="rounded-md bg-white/15 px-2 py-0.5 font-mono text-xs tracking-tight text-purple-100">
            go.clerk.com/sonny
          </span>
        </a>
      </body>
    </html>
  );
}
