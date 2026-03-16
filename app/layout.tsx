import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RentalCar",
  description: "Service for browsing and renting cars",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
