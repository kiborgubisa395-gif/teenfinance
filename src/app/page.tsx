import type { Metadata } from "next";
import Workspace from "@/components/workspace";

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { alternates: { canonical: process.env.NEXT_PUBLIC_SITE_URL } }
    : {}),
};
export default function Home() {
  return <Workspace section="dashboard" />;
}
