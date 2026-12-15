import "./globals.css";
import Script from "next/script";

import type { Metadata } from "next";

export const metadata: Metadata = { title: "ConsentTestLab", description: "Test consent management on a dummy website" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Script
          src="http://localhost:3000/banner.js"
          data-key="tp_ck_s3yeWXvlFlCK392m"
          data-autoblock
        />
        {children}
      </body>
    </html>
  );
}
