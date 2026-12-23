import { notFound } from "next/navigation";
import Workspace from "@/components/workspace";
import { sections, type Section } from "@/lib/model";

export function generateStaticParams() {
  return sections.filter(s => s !== "dashboard").map(section => ({ section }));
}
export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (section === "dashboard" || !sections.includes(section as Section)) notFound();
  return <Workspace section={section as Section} />;
}
