import { MediaLibrary } from "@/components/panel/media-library";
import { getMediaStatus } from "@/lib/storage";
import { listMedia } from "@/lib/panel/media-actions";

export default async function MediaPage() {
  const items = await listMedia();
  const status = getMediaStatus();
  return <MediaLibrary items={items} writable={status.writable} label={status.label} />;
}
