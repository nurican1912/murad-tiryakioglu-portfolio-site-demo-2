import { notFound } from "next/navigation";
import { CollectionManager } from "@/components/panel/collection-manager";
import { getContent } from "@/lib/content";
import { collections, readCollection, type CollectionId } from "@/lib/panel/collections";

function isCollectionId(value: string): value is CollectionId {
  return value in collections;
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  if (!isCollectionId(collection)) notFound();

  const content = await getContent();
  const items = [...readCollection(content, collection)].sort(
    (a, b) => a.display_order - b.display_order,
  );

  return <CollectionManager collectionId={collection} items={items} />;
}
