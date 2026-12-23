import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  title: "TeenFinance — финансовая грамотность для подростков",
  description: "TeenFinance — учебная платформа для подростков 10–14 лет. Изучай бюджет, создавай цели накоплений и проходи финансовые уроки с виртуальными деньгами.",
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  openGraph: {
    title: "TeenFinance",
    description: "Учебная платформа финансовой грамотности для подростков.",
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
  },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>;
}
