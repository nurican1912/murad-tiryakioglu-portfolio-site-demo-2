// Postgres (Neon) tabanlı depo — üretim ortamı.
//
// Tek tablo, tek satır, tek jsonb sütunu. İçerik her zaman bütün olarak okunup
// yazıldığı için ORM ve göç (migration) altyapısına gerek yok; tablo ilk çağrıda
// kendini oluşturur. Yeni bir içerik alanı eklemek şema değişikliği gerektirmez.
import { neon } from "@neondatabase/serverless";
import { createSeedContent } from "@/lib/store/seed";
import type { ContentStore, SiteContent } from "@/lib/store/types";

const TABLE = "site_content";

export function createPostgresStore(connectionString: string): ContentStore {
  const sql = neon(connectionString);
  let ready: Promise<void> | null = null;

  async function ensureTable() {
    ready ??= (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS site_content (
          id          integer PRIMARY KEY DEFAULT 1,
          data        jsonb   NOT NULL,
          updated_at  timestamptz NOT NULL DEFAULT now(),
          CONSTRAINT site_content_single_row CHECK (id = 1)
        )
      `;
    })();
    return ready;
  }

  return {
    label: "postgres",
    writable: true,

    async read(): Promise<SiteContent> {
      await ensureTable();
      const rows = (await sql`SELECT data FROM ${sql.unsafe(TABLE)} WHERE id = 1`) as {
        data: SiteContent;
      }[];
      if (rows.length > 0) return rows[0].data;

      // İlk çalıştırma: başlangıç içeriğini yaz ve döndür.
      const seed = createSeedContent();
      await sql`INSERT INTO site_content (id, data) VALUES (1, ${JSON.stringify(seed)}::jsonb)
                ON CONFLICT (id) DO NOTHING`;
      return seed;
    },

    async write(content: SiteContent): Promise<void> {
      await ensureTable();
      await sql`
        INSERT INTO site_content (id, data, updated_at)
        VALUES (1, ${JSON.stringify(content)}::jsonb, now())
        ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()
      `;
    },
  };
}
