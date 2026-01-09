import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Ethereum Zurich Hackathon 2026",
  description: "Join the Ethereum Zurich Hackathon 2026 - April 10-12, Zurich, Switzerland",
  openGraph: {
    title: "Ethereum Zurich Hackathon 2026",
    description: "Join the Ethereum Zurich Hackathon 2026 - April 10-12, Zurich, Switzerland",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
