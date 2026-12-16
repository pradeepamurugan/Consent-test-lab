import "./globals.css";
import Script from "next/script";

import type { Metadata } from "next";

export const metadata: Metadata = { title: "ConsentTestLab", description: "Test consent management on a dummy website" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script src="https://cdn.truecookieconsent.com/js/latest/banner.js"
          data-key="tp_ck_KcQy71HSbFjUrrUf"
          data-api="https://demo.trueprivacy.io" async>
        </script>
        {children}
      </body>
    </html>
  );
}
