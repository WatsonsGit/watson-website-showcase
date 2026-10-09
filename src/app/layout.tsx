import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { playfair, cormorant, sourceSans, crimsonPro, jetbrainsMono, sora, dmSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Watson Saintsulne — Division Dilutes. Clarity Compounds.",
    template: "%s | Watson Saintsulne",
  },
  description:
    "Helping multi-gifted solo founders stop living divided and start living defined. AI systems builder, real estate operator, professional dancer.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://imwatson.io"
  ),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Watson Saintsulne",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@imwatson_os",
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
      className={`${playfair.variable} ${cormorant.variable} ${sourceSans.variable} ${crimsonPro.variable} ${jetbrainsMono.variable} ${sora.variable} ${dmSans.variable}`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
