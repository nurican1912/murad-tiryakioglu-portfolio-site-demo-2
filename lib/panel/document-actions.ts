"use server";

import { revalidatePath } from "next/cache";
import { isSignedIn } from "@/lib/auth/session";
import { getContent } from "@/lib/content";
import type { TextKey } from "@/lib/content/texts";
import { getStore } from "@/lib/store";
import type { Appearance, Profile, SiteContent } from "@/lib/store/types";

async function mutate(patch: (content: SiteContent) => SiteContent) {
  if (!(await isSignedIn())) throw new Error("Bu işlem için giriş gerekiyor.");
  const current = structuredClone(await getContent());
  await getStore().write(patch(current));
  revalidatePath("/", "layout");
}

export async function saveProfile(profile: Profile) {
  await mutate((content) => ({ ...content, profile }));
}

export async function saveTexts(texts: Record<TextKey, { tr: string; en: string }>) {
  await mutate((content) => ({ ...content, texts }));
}

export async function saveAppearance(appearance: Appearance) {
  await mutate((content) => ({ ...content, appearance }));
}

/** Bir sayfadaki bloğun görünürlüğünü değiştirir. */
export async function toggleBlock(pageId: string, blockId: string) {
  await mutate((content) => ({
    ...content,
    pages: content.pages.map((page) =>
      page.page !== pageId
        ? page
        : {
            ...page,
            blocks: page.blocks.map((block) =>
              block.id !== blockId
                ? block
                : {
                    ...block,
                    visibility: block.visibility === "published" ? "draft" : "published",
                  },
            ),
          },
    ),
  }));
}

/** Bir sayfadaki bloğun sırasını değiştirir. */
export async function moveBlock(pageId: string, blockId: string, direction: -1 | 1) {
  await mutate((content) => ({
    ...content,
    pages: content.pages.map((page) => {
      if (page.page !== pageId) return page;
      const blocks = [...page.blocks].sort((a, b) => a.display_order - b.display_order);
      const index = blocks.findIndex((block) => block.id === blockId);
      const target = index + direction;
      if (index === -1 || target < 0 || target >= blocks.length) return page;
      [blocks[index], blocks[target]] = [blocks[target], blocks[index]];
      return {
        ...page,
        blocks: blocks.map((block, i) => ({ ...block, display_order: i + 1 })),
      };
    }),
  }));
}
