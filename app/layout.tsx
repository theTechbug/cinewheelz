import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CineWheelz — Cars, clarity & everything in between",
  description: "Independent car reviews, automotive stories and useful guides for India's car buyers and enthusiasts.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
