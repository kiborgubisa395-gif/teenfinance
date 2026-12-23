import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./explore.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  title: "TeenFuture",
  description: "TeenFuture — бесплатная образовательная платформа о финансах, науке и открытиях для подростков.",
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  openGraph: {
    title: "TeenFuture",
    description: "Бесплатная образовательная платформа для подростков.",
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
  },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>;
}
