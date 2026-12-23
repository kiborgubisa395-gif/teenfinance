import { notFound } from "next/navigation";
import ExploreHub from "@/components/explore-hub";
import { exploreLessons } from "@/lib/explore-content";
export function generateStaticParams() { return exploreLessons.map(({ id }) => ({ id })); }
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!exploreLessons.some(l => l.id === id)) notFound();
  return <ExploreHub key={id} section="lesson" id={id} />;
}

