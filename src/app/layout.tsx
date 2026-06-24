import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartHome",
  description: "AI-powered smart home dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{ width: "100%", overflowX: "hidden" }}>{children}</body>
    </html>
  );
}
