import { notFound } from "next/navigation";
import ExploreHub from "@/components/explore-hub";
import { exploreCategories } from "@/lib/explore-content";
export function generateStaticParams() { return exploreCategories.map(({ id }) => ({ id })); }
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!exploreCategories.some(c => c.id === id)) notFound();
  return <ExploreHub key={id} section="category" id={id} />;
}

