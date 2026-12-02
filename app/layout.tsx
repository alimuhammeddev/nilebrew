import type { Metadata } from "next";
import { Hepta_Slab, Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { CartProvider } from "@/context/CartContext";
import { Toaster } from "react-hot-toast";

const heptaSlab = Hepta_Slab({
  variable: "--font-hepta-slab",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://nilebrew-dl9u.vercel.app").trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nile Brew | Premium Coffeehouse & Roastery",
    template: "%s | Nile Brew",
  },
  description:
    "Nile Brew is a premium coffeehouse crafting rich, small-batch coffee with heritage and bold flavor. Explore our menu, visit our space, and order online.",
  keywords: [
    "Nile Brew",
    "premium coffee",
    "coffee shop",
    "artisan coffee",
    "specialty coffee roastery",
    "order coffee online",
  ],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "Nile Brew | Premium Coffeehouse & Roastery",
    description:
      "Rich, small-batch coffee crafted with heritage and bold flavor. Discover Nile Brew's menu, story, and space.",
    url: siteUrl,
    siteName: "Nile Brew",
    images: [{ url: "/hero.png", width: 1200, height: 630, alt: "Nile Brew coffeehouse" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nile Brew | Premium Coffeehouse & Roastery",
    description:
      "Rich, small-batch coffee crafted with heritage and bold flavor.",
    images: ["/hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          suppressHydrationWarning
          className={`${heptaSlab.variable} ${inter.variable} font-sans antialiased`}
        >
          <CartProvider>
            {children}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 1500,
                style: {
                  fontSize: "14px",
                  borderRadius: "8px",
                },
              }}
            />
          </CartProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
