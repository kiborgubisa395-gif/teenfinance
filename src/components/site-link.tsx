import NextLink from "next/link";
import type { AnchorHTMLAttributes } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

export default function SiteLink({ href, ...props }: Props) {
  if (process.env.NEXT_PUBLIC_STATIC_EXPORT !== "true" || !href.startsWith("/") || href.startsWith("//")) {
    return <NextLink href={href} {...props} />;
  }
  const [, pathname, suffix] = href.match(/^([^?#]*)(.*)$/) || ["", href, ""];
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const path = pathname.endsWith("/") ? pathname : pathname + "/";
  return <a href={base + path + suffix} {...props} />;
}