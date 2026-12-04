import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Edward Lin — Staff Frontend Engineer",
  description: "Portfolio and engineering profile of Edward Lin.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-TW">
      <body>{children}</body>
    </html>
  );
}
