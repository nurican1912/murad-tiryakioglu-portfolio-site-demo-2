import { AppearanceEditor } from "@/components/panel/appearance-editor";
import { getContent } from "@/lib/content";

export default async function AppearancePage() {
  const content = await getContent();
  return <AppearanceEditor appearance={content.appearance} />;
}
