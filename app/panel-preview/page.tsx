import type { Metadata } from "next";
import { PanelPreview } from "@/components/panel-preview";

export const metadata: Metadata = {
  title: "Panel Preview",
  description: "Yerel ve auth içermeyen içerik yönetimi deneyimi demosu.",
  robots: { index: false, follow: false },
};

export default function PanelPreviewPage() {
  return <PanelPreview />;
}
