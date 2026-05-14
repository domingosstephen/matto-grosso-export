import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mattogrossoexportltd.com.br"),
  title: {
    default:
      "Matto Grosso Export Ltd | Premium Brazilian Agricultural Commodities",
    template: "%s | Matto Grosso Export Ltd",
  },
  description:
    "Trusted supplier of premium Brazilian agricultural commodities including soybeans, sunflower oil, soybean oil, ICUMSA 45 sugar, frozen chicken, yellow corn, and rice. Global supply with reliable delivery.",
  keywords: [
    "Brazilian agricultural exports",
    "soybean oil supplier",
    "sunflower oil exporter",
    "ICUMSA 45 sugar",
    "frozen chicken Brazil",
    "yellow corn export",
    "rice exporter",
    "agricultural commodities",
    "Brazil food exports",
    "bulk grain supplier",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Matto Grosso Export Ltd",
    title:
      "Matto Grosso Export Ltd | Premium Brazilian Agricultural Commodities",
    description:
      "Trusted supplier of premium Brazilian agricultural commodities. Global supply, certified quality, reliable delivery.",
    images: [{ url: "/images/hero/hero-main.jpg", width: 2070, height: 1380 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matto Grosso Export Ltd",
    description:
      "Premium Brazilian agricultural commodities — soybeans, oils, sugar, grains, and poultry for global markets.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
