import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invoice Payment Prediction Tool",
  description: "Predict which invoices will be paid late. Analyze client payment history and get risk scores, payment predictions, and cash flow forecasts."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5fc04e73-3f9e-46c2-a7b0-49bd812df7b7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
