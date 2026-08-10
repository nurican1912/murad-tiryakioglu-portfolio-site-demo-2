"use server";

import { isSignedIn } from "@/lib/auth/session";
import { getMediaStore } from "@/lib/storage";
import type { MediaItem } from "@/lib/storage/types";

export async function listMedia(
  folder?: "covers" | "portraits",
): Promise<MediaItem[]> {
  if (!(await isSignedIn())) return [];
  return getMediaStore().list(folder);
}
