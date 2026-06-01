import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manila Pen - Storefront Deck",
  description: "A working deck scaffold for Manila Pen storefront planning.",
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
