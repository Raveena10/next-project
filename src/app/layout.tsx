import Link from "next/link";
import "./globals.css";
import { ReactNode } from "react";

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <Link href="/about">About</Link>
          <Link href="/parent">Parent</Link>
          <Link href="/home">Home</Link>
          <Link href="/">Welcome Page</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}