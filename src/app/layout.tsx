import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Velaris - Premium Buy & Sell Cryptocurrency Platform",
  description: "Securely trade, invest, send, and spend Bitcoin, Ethereum, and other cryptocurrencies with modern premium glassmorphic UI.",
  icons: {
    icon: "/assets/images/logo/fav_icon.png?v=2",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
