import { TextsEditor } from "@/components/panel/texts-editor";
import { getContent } from "@/lib/content";

export default async function TextsPage() {
  const content = await getContent();
  return <TextsEditor texts={content.texts} />;
}
