import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Website Uptime Cost Calculator",
  description: "Calculate revenue lost during website downtime. Monitor uptime and know the exact financial impact of every outage."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="66795e3c-8d85-4ddc-be3b-8c267adc3599"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
