import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Manila Penography - Storefront Deck",
  description: "A working deck scaffold for The Manila Penography storefront planning.",
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
