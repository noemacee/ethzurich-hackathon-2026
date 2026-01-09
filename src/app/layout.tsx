import type { Metadata } from "next";
import "./globals.css";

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
        {children}
      </body>
    </html>
  );
}
