import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SERVORA | Pest Control & Property Care in Rawalpindi and Islamabad",
  description:
    "Request a free inspection for pest and termite control, waterproofing, heat proofing or water tank cleaning in Rawalpindi and Islamabad.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
