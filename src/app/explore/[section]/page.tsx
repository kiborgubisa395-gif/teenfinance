import { notFound } from "next/navigation";
import ExploreHub from "@/components/explore-hub";
const sections = ["lessons","challenges","progress"] as const;
export function generateStaticParams() { return sections.map(section => ({ section })); }
export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!sections.includes(section as typeof sections[number])) notFound();
  return <ExploreHub key={section} section={section as typeof sections[number]} />;
}

