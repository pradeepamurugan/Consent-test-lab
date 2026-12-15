import "./globals.css";
import Script from "next/script";

import type { Metadata } from "next";

export const metadata: Metadata = { title: "ConsentTestLab", description: "Test consent management on a dummy website" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Script
          src="https://cdn.truecookieconsent.com/js/latest/banner.js"
          data-key="tp_ck_n5UHzmVwtvKUqqhQ"
          data-api="https://demo.trueprivacy.io" async
        />
        {children}
      </body>
    </html>
  );
}
