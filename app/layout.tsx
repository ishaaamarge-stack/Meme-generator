import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meme Generator",
  description: "Create quick memes with custom dialogue and captions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
