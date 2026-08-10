/**
 * Tek veri kapısı.
 *
 * Sitedeki hiçbir bileşen depoyu doğrudan tanımaz; her şey buradan geçer.
 * Deponun dosya mı Postgres mi olduğu buradan aşağısını ilgilendirmez.
 */
import { cache } from "react";
import { getStore } from "@/lib/store";
import { resolveTexts, type Texts } from "@/lib/content/texts";
import type { PageBlock } from "@/lib/content/pages";
import type { SiteContent } from "@/lib/store/types";
import type { PublicPage } from "@/data/site-v2";
import type { Locale } from "@/data/types";

/**
 * Aynı istek içinde depo bir kez okunur. Bir sayfada onlarca bileşen içerik
 * istese bile tek okuma yapılır.
 */
export const getContent = cache(async (): Promise<SiteContent> => {
  return getStore().read();
});

/** Yayında olan kayıtları sıraya dizer. */
function visible<T extends { display_order: number; visibility: string }>(
  items: readonly T[],
): T[] {
  return items
    .filter((item) => item.visibility === "published")
    .sort((a, b) => a.display_order - b.display_order);
}

export async function getTexts(locale: Locale): Promise<Texts> {
  const content = await getContent();
  return resolveTexts(content.texts, locale);
}

export async function getProfile() {
  return (await getContent()).profile;
}

export async function getResearchAreas() {
  return visible((await getContent()).researchAreas);
}

export async function getCareer() {
  return visible((await getContent()).career);
}

export async function getCourses() {
  return visible((await getContent()).courses);
}

export async function getProjects() {
  return visible((await getContent()).projects);
}

/** Yayında olan kitaplar, panelde verilen sıraya göre. */
export async function getBooks() {
  return (await getContent()).books
    .filter((book) => book.status === "published")
    .sort((a, b) => a.display_order - b.display_order);
}

/** Yayında olan yayınlar, yeniden eskiye. */
export async function getPublications() {
  return (await getContent()).publications
    .filter((publication) => publication.status === "published")
    .sort((a, b) => b.year - a.year);
}

export async function getAppearance() {
  return (await getContent()).appearance;
}

export async function getPageBlocks(page: PublicPage): Promise<PageBlock[]> {
  const content = await getContent();
  const definition = content.pages.find((entry) => entry.page === page);
  if (!definition) return [];
  return definition.blocks
    .filter((block) => block.visibility === "published")
    .sort((a, b) => a.display_order - b.display_order);
}

export type { Texts };
