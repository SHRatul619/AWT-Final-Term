import type { Metadata } from "next";
import Navbar from "@/custom_components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Inventory Dashboard",
  description: "Manage products, prices, stock, and categories.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ padding: "20px", maxWidth: "1100px", margin: "0 auto" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
