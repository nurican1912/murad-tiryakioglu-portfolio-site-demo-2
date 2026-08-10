import { PagesEditor } from "@/components/panel/pages-editor";
import { getContent } from "@/lib/content";

export default async function PagesPage() {
  const content = await getContent();
  return <PagesEditor pages={content.pages} />;
}
