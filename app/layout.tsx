import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GREYO — Digital Designer & Framer Developer",
  description:
    "Based in Los Angeles, California. Minimalist portfolio of Greyola Finn, Digital Designer & Framer Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#0a0a0a] text-white font-sans antialiased selection:bg-[#ff462e] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
