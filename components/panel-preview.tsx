"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Check,
  ChevronRight,
  CircleUserRound,
  Eye,
  FileText,
  FolderKanban,
  GraduationCap,
  ImageIcon,
  LayoutDashboard,
  Menu,
  Pencil,
  Plus,
  RefreshCcw,
  Save,
  Star,
  Trash2,
  X,
} from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { useDemoData } from "@/components/demo-data-provider";
import type {
  AcademicRole,
  Book,
  ContentStatus,
  Publication,
  PublicationType,
} from "@/data/types";

type PanelSection =
  | "overview"
  | "pages"
  | "profile"
  | "books"
  | "publications"
  | "initiatives"
  | "courses"
  | "media";

const coverOptions = [
  "/covers/devletle-kalkinma.jpg",
  "/covers/afetlerle-kalkinma.jpg",
  "/covers/afetlerle-yoksullasma.jpg",
  "/covers/teknolojik-yetenek-transferi.jpg",
  "/covers/yerli-uretim-politik-ekonomi.jpg",
];

const navigation: {
  id: PanelSection;
  label: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: "overview", label: "Genel Bakış", icon: LayoutDashboard },
  { id: "pages", label: "Sayfalar", icon: FolderKanban },
  { id: "profile", label: "Profil", icon: CircleUserRound },
  { id: "books", label: "Kitaplar", icon: BookOpen },
  { id: "publications", label: "Yayınlar", icon: FileText },
  { id: "initiatives", label: "Akademik Girişimler", icon: FolderKanban },
  { id: "courses", label: "Dersler", icon: GraduationCap },
  { id: "media", label: "Medya", icon: ImageIcon },
];

function emptyBook(order: number): Book {
  return {
    id: `book-${Date.now()}`,
    slug: `yeni-kitap-${Date.now()}`,
    title_tr: "",
    title_en: "",
    subtitle_tr: "",
    subtitle_en: "",
    description_tr: "",
    description_en: "",
    cover: coverOptions[0],
    contributors: ["Murad Tiryakioğlu"],
    academic_role: "author",
    publisher: "",
    publication_year: new Date().getFullYear(),
    isbn: "",
    page_count: 0,
    categories: [],
    purchase_links: [],
    featured: false,
    display_order: order,
    status: "draft",
  };
}

function emptyPublication(): Publication {
  return {
    id: `publication-${Date.now()}`,
    title_tr: "",
    title_en: "",
    type: "article",
    year: new Date().getFullYear(),
    authors: ["Murad Tiryakioğlu"],
    abstract_tr: "",
    abstract_en: "",
    venue_tr: "",
    venue_en: "",
    url: "#",
    featured: false,
    status: "draft",
  };
}

function StatusBadge({ status }: { status: ContentStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] ${
        status === "published"
          ? "bg-emerald-100 text-emerald-800"
          : "bg-amber-100 text-amber-800"
      }`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status === "published" ? "Yayında" : "Taslak"}
    </span>
  );
}

function PanelButton({
  children,
  onClick,
  tone = "neutral",
  title,
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  tone?: "neutral" | "primary" | "danger";
  title?: string;
  disabled?: boolean;
}) {
  const tones = {
    neutral: "border-ink/15 bg-white text-ink hover:border-ink/40",
    primary: "border-ink bg-ink text-white hover:bg-rust hover:border-rust",
    danger: "border-red-200 bg-white text-red-700 hover:bg-red-50",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`inline-flex min-h-10 items-center justify-center gap-2 border px-3 text-xs font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${tones[tone]}`}
    >
      {children}
    </button>
  );
}

function Overview({
  books,
  publications,
  onNavigate,
}: {
  books: Book[];
  publications: Publication[];
  onNavigate: (section: PanelSection) => void;
}) {
  const stats = [
    {
      label: "Toplam kitap",
      value: books.length,
      note: `${books.filter((item) => item.featured).length} öne çıkan`,
      section: "books" as const,
    },
    {
      label: "Toplam yayın",
      value: publications.length,
      note: `${publications.filter((item) => item.status === "draft").length} taslak`,
      section: "publications" as const,
    },
    {
      label: "Yayındaki içerik",
      value:
        books.filter((item) => item.status === "published").length +
        publications.filter((item) => item.status === "published").length,
      note: "Public sitede görünür",
      section: "overview" as const,
    },
  ];
  return (
    <div>
      <PanelHeading
        eyebrow="İçerik yönetimi"
        title="Genel Bakış"
        description="Demo portfolyonun yayın durumunu ve öne çıkan içeriklerini tek yerde izleyin."
      />
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <button
            key={stat.label}
            type="button"
            onClick={() => onNavigate(stat.section)}
            className="group min-h-48 border border-ink/10 bg-white p-6 text-left transition-transform hover:-translate-y-1"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink/45">
              {stat.label}
            </p>
            <p className="mt-5 font-display text-6xl">{stat.value}</p>
            <p className="mt-5 flex items-center justify-between text-xs text-ink/55">
              {stat.note}
              <ChevronRight size={15} className="transition-transform group-hover:translate-x-1" />
            </p>
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_.65fr]">
        <div className="border border-ink/10 bg-white p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl">Öne çıkan kitaplar</h2>
            <button
              type="button"
              onClick={() => onNavigate("books")}
              className="text-xs font-bold text-rust"
            >
              Yönet
            </button>
          </div>
          <div className="mt-5 divide-y divide-ink/10 border-t border-ink/10">
            {books
              .filter((book) => book.featured)
              .slice(0, 3)
              .map((book) => (
                <div key={book.id} className="flex items-center gap-4 py-4">
                  <div className="relative h-20 w-14 shrink-0 overflow-hidden">
                    <Image src={book.cover} alt="" fill className="object-contain" sizes="56px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-xl">{book.title_tr}</p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.1em] text-ink/45">
                      {book.publication_year} · {book.publisher}
                    </p>
                  </div>
                  <StatusBadge status={book.status} />
                </div>
              ))}
          </div>
        </div>
        <div className="bg-moss p-7 text-white">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/55">
            Demo notu
          </p>
          <h2 className="mt-5 font-display text-4xl leading-tight">
            Değişiklikler bu tarayıcıda saklanır.
          </h2>
          <p className="mt-5 text-sm leading-7 text-white/65">
            Bu panel gerçek bir yönetim sistemi değildir. localStorage ile public site deneyimini
            sunum amaçlı simüle eder.
          </p>
        </div>
      </div>
    </div>
  );
}

function PanelHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 border-b border-ink/15 pb-7 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-rust">{eyebrow}</p>
        <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-ink/55">{description}</p>
      </div>
      {action}
    </div>
  );
}

function BooksManager({
  books,
  setBooks,
  onEdit,
  onAdd,
  announce,
}: {
  books: Book[];
  setBooks: (books: Book[]) => void;
  onEdit: (book: Book) => void;
  onAdd: () => void;
  announce: (message: string) => void;
}) {
  const ordered = [...books].sort((a, b) => a.display_order - b.display_order);

  function remove(book: Book) {
    if (!window.confirm(`“${book.title_tr || "İsimsiz kitap"}” silinsin mi?`)) return;
    setBooks(books.filter((item) => item.id !== book.id));
    announce("Kitap demo arşivinden silindi.");
  }

  function toggleFeatured(book: Book) {
    setBooks(
      books.map((item) =>
        item.id === book.id ? { ...item, featured: !item.featured } : item,
      ),
    );
    announce(book.featured ? "Kitap öne çıkanlardan çıkarıldı." : "Kitap öne çıkarıldı.");
  }

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= ordered.length) return;
    const next = [...ordered];
    [next[index], next[target]] = [next[target], next[index]];
    setBooks(next.map((item, itemIndex) => ({ ...item, display_order: itemIndex + 1 })));
    announce("Kitap sıralaması güncellendi.");
  }

  return (
    <div>
      <PanelHeading
        eyebrow="Koleksiyon"
        title="Kitaplar"
        description="İki dilli kitap bilgilerini yönetin, öne çıkarın ve sitedeki sergileme sırasını değiştirin."
        action={
          <PanelButton onClick={onAdd} tone="primary">
            <Plus size={15} /> Yeni kitap
          </PanelButton>
        }
      />
      <div className="mt-7 space-y-3">
        {ordered.map((book, index) => (
          <article
            key={book.id}
            className="grid gap-4 border border-ink/10 bg-white p-4 sm:grid-cols-[72px_1fr_auto] sm:items-center"
          >
            <div className="relative h-28 w-[72px] overflow-hidden shadow-md">
              <Image src={book.cover} alt="" fill className="object-contain" sizes="72px" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={book.status} />
                {book.featured && (
                  <span className="inline-flex items-center gap-1 bg-rust/10 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-rust">
                    <Star size={11} fill="currentColor" /> Öne çıkan
                  </span>
                )}
              </div>
              <h2 className="mt-2 truncate font-display text-2xl">{book.title_tr || "İsimsiz kitap"}</h2>
              <p className="truncate text-sm text-ink/45">{book.title_en || "İngilizce başlık bekliyor"}</p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink/40">
                {book.publication_year} · {book.publisher || "Yayınevi belirtilmedi"} · Sıra{" "}
                {index + 1}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 sm:max-w-[250px] sm:justify-end">
              <PanelButton
                onClick={() => move(index, -1)}
                disabled={index === 0}
                title="Yukarı taşı"
              >
                <ArrowUp size={14} />
              </PanelButton>
              <PanelButton
                onClick={() => move(index, 1)}
                disabled={index === ordered.length - 1}
                title="Aşağı taşı"
              >
                <ArrowDown size={14} />
              </PanelButton>
              <PanelButton onClick={() => toggleFeatured(book)} title="Öne çıkar">
                <Star size={14} fill={book.featured ? "currentColor" : "none"} />
              </PanelButton>
              <PanelButton onClick={() => onEdit(book)}>
                <Pencil size={14} /> Düzenle
              </PanelButton>
              <PanelButton onClick={() => remove(book)} tone="danger" title="Sil">
                <Trash2 size={14} />
              </PanelButton>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function PublicationsManager({
  publications,
  setPublications,
  onEdit,
  onAdd,
  announce,
}: {
  publications: Publication[];
  setPublications: (items: Publication[]) => void;
  onEdit: (publication: Publication) => void;
  onAdd: () => void;
  announce: (message: string) => void;
}) {
  function toggleFeatured(publication: Publication) {
    setPublications(
      publications.map((item) =>
        item.id === publication.id ? { ...item, featured: !item.featured } : item,
      ),
    );
    announce("Yayının öne çıkma durumu güncellendi.");
  }
  return (
    <div>
      <PanelHeading
        eyebrow="Akademik arşiv"
        title="Yayınlar"
        description="Yayınların Türkçe ve İngilizce bilgilerini, türünü ve yayın durumunu düzenleyin."
        action={
          <PanelButton onClick={onAdd} tone="primary">
            <Plus size={15} /> Yeni yayın
          </PanelButton>
        }
      />
      <div className="mt-7 divide-y divide-ink/10 border border-ink/10 bg-white">
        {publications.map((publication) => (
          <article
            key={publication.id}
            className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[110px_1fr_auto] lg:items-center"
          >
            <div>
              <p className="font-display text-4xl text-rust">{publication.year}</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/45">
                {publication.type}
              </p>
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={publication.status} />
                {publication.featured && (
                  <span className="bg-rust/10 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-rust">
                    Öne çıkan
                  </span>
                )}
              </div>
              <h2 className="mt-2 font-display text-2xl leading-tight">
                {publication.title_tr || "İsimsiz yayın"}
              </h2>
              <p className="mt-1 truncate text-sm text-ink/45">
                {publication.title_en || "İngilizce başlık bekliyor"}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:justify-end">
              <PanelButton onClick={() => toggleFeatured(publication)}>
                <Star size={14} fill={publication.featured ? "currentColor" : "none"} />
              </PanelButton>
              <PanelButton onClick={() => onEdit(publication)}>
                <Pencil size={14} /> Düzenle
              </PanelButton>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function BookEditor({
  initial,
  onClose,
  onSave,
}: {
  initial: Book;
  onClose: () => void;
  onSave: (book: Book) => void;
}) {
  const [draft, setDraft] = useState(initial);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(draft);
  }
  return (
    <EditorShell title={initial.title_tr ? "Kitabı düzenle" : "Yeni kitap"} onClose={onClose}>
      <form onSubmit={submit} className="space-y-7">
        <LanguageFields
          tr={
            <>
              <Field label="Başlık (TR)">
                <input
                  required
                  value={draft.title_tr}
                  onChange={(event) => setDraft({ ...draft, title_tr: event.target.value })}
                  className="panel-input"
                />
              </Field>
              <Field label="Alt başlık (TR)">
                <input
                  value={draft.subtitle_tr}
                  onChange={(event) => setDraft({ ...draft, subtitle_tr: event.target.value })}
                  className="panel-input"
                />
              </Field>
              <Field label="Açıklama (TR)">
                <textarea
                  required
                  rows={5}
                  value={draft.description_tr}
                  onChange={(event) =>
                    setDraft({ ...draft, description_tr: event.target.value })
                  }
                  className="panel-input resize-none"
                />
              </Field>
            </>
          }
          en={
            <>
              <Field label="Title (EN)">
                <input
                  required
                  value={draft.title_en}
                  onChange={(event) => setDraft({ ...draft, title_en: event.target.value })}
                  className="panel-input"
                />
              </Field>
              <Field label="Subtitle (EN)">
                <input
                  value={draft.subtitle_en}
                  onChange={(event) => setDraft({ ...draft, subtitle_en: event.target.value })}
                  className="panel-input"
                />
              </Field>
              <Field label="Description (EN)">
                <textarea
                  required
                  rows={5}
                  value={draft.description_en}
                  onChange={(event) =>
                    setDraft({ ...draft, description_en: event.target.value })
                  }
                  className="panel-input resize-none"
                />
              </Field>
            </>
          }
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Yayınevi">
            <input
              required
              value={draft.publisher}
              onChange={(event) => setDraft({ ...draft, publisher: event.target.value })}
              className="panel-input"
            />
          </Field>
          <Field label="ISBN">
            <input
              value={draft.isbn}
              onChange={(event) => setDraft({ ...draft, isbn: event.target.value })}
              className="panel-input"
            />
          </Field>
          <Field label="Yayın yılı">
            <input
              type="number"
              min="1900"
              max="2100"
              value={draft.publication_year}
              onChange={(event) =>
                setDraft({ ...draft, publication_year: Number(event.target.value) })
              }
              className="panel-input"
            />
          </Field>
          <Field label="Sayfa sayısı">
            <input
              type="number"
              min="0"
              value={draft.page_count}
              onChange={(event) =>
                setDraft({ ...draft, page_count: Number(event.target.value) })
              }
              className="panel-input"
            />
          </Field>
          <Field label="Akademik rol">
            <select
              value={draft.academic_role}
              onChange={(event) =>
                setDraft({ ...draft, academic_role: event.target.value as AcademicRole })
              }
              className="panel-input"
            >
              {(["author", "co-author", "editor", "co-editor", "compiler", "chapter-author"] as const).map(
                (role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ),
              )}
            </select>
          </Field>
          <Field label="Durum">
            <select
              value={draft.status}
              onChange={(event) =>
                setDraft({ ...draft, status: event.target.value as ContentStatus })
              }
              className="panel-input"
            >
              <option value="draft">Taslak</option>
              <option value="published">Yayında</option>
            </select>
          </Field>
        </div>
        <Field label="Yerel kapak seçimi">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {coverOptions.map((cover) => (
              <button
                key={cover}
                type="button"
                onClick={() => setDraft({ ...draft, cover })}
                className={`relative aspect-[2/3] overflow-hidden border-2 ${
                  draft.cover === cover ? "border-rust" : "border-transparent"
                }`}
                aria-label="Kapak seç"
              >
                <Image src={cover} alt="" fill className="object-contain" sizes="100px" />
                {draft.cover === cover && (
                  <span className="absolute right-1 top-1 grid size-6 place-items-center rounded-full bg-rust text-white">
                    <Check size={13} />
                  </span>
                )}
              </button>
            ))}
          </div>
        </Field>
        <label className="flex min-h-11 items-center gap-3 text-sm font-semibold">
          <input
            type="checkbox"
            checked={draft.featured}
            onChange={(event) => setDraft({ ...draft, featured: event.target.checked })}
            className="size-4 accent-rust"
          />
          Kitabı ana sayfada öne çıkar
        </label>
        <div className="sticky bottom-0 flex justify-end gap-2 border-t border-ink/10 bg-white py-4">
          <PanelButton onClick={onClose}>Vazgeç</PanelButton>
          <button
            type="submit"
            className="inline-flex min-h-10 items-center gap-2 bg-ink px-4 text-xs font-bold text-white hover:bg-rust"
          >
            <Save size={14} /> Kaydet
          </button>
        </div>
      </form>
    </EditorShell>
  );
}

function PublicationEditor({
  initial,
  onClose,
  onSave,
}: {
  initial: Publication;
  onClose: () => void;
  onSave: (publication: Publication) => void;
}) {
  const [draft, setDraft] = useState(initial);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(draft);
  }
  return (
    <EditorShell title={initial.title_tr ? "Yayını düzenle" : "Yeni yayın"} onClose={onClose}>
      <form onSubmit={submit} className="space-y-7">
        <LanguageFields
          tr={
            <>
              <Field label="Başlık (TR)">
                <input
                  required
                  value={draft.title_tr}
                  onChange={(event) => setDraft({ ...draft, title_tr: event.target.value })}
                  className="panel-input"
                />
              </Field>
              <Field label="Kısa özet (TR)">
                <textarea
                  rows={5}
                  value={draft.abstract_tr}
                  onChange={(event) => setDraft({ ...draft, abstract_tr: event.target.value })}
                  className="panel-input resize-none"
                />
              </Field>
              <Field label="Dergi / yayın bilgisi (TR)">
                <input
                  value={draft.venue_tr}
                  onChange={(event) => setDraft({ ...draft, venue_tr: event.target.value })}
                  className="panel-input"
                />
              </Field>
            </>
          }
          en={
            <>
              <Field label="Title (EN)">
                <input
                  required
                  value={draft.title_en}
                  onChange={(event) => setDraft({ ...draft, title_en: event.target.value })}
                  className="panel-input"
                />
              </Field>
              <Field label="Abstract (EN)">
                <textarea
                  rows={5}
                  value={draft.abstract_en}
                  onChange={(event) => setDraft({ ...draft, abstract_en: event.target.value })}
                  className="panel-input resize-none"
                />
              </Field>
              <Field label="Journal / venue (EN)">
                <input
                  value={draft.venue_en}
                  onChange={(event) => setDraft({ ...draft, venue_en: event.target.value })}
                  className="panel-input"
                />
              </Field>
            </>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Tür">
            <select
              value={draft.type}
              onChange={(event) =>
                setDraft({ ...draft, type: event.target.value as PublicationType })
              }
              className="panel-input"
            >
              <option value="article">Makale</option>
              <option value="chapter">Kitap bölümü</option>
              <option value="conference">Bildiri</option>
              <option value="report">Rapor</option>
            </select>
          </Field>
          <Field label="Yıl">
            <input
              type="number"
              value={draft.year}
              onChange={(event) => setDraft({ ...draft, year: Number(event.target.value) })}
              className="panel-input"
            />
          </Field>
          <Field label="Yazarlar (virgülle ayırın)">
            <input
              value={draft.authors.join(", ")}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  authors: event.target.value
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
                })
              }
              className="panel-input"
            />
          </Field>
          <Field label="Durum">
            <select
              value={draft.status}
              onChange={(event) =>
                setDraft({ ...draft, status: event.target.value as ContentStatus })
              }
              className="panel-input"
            >
              <option value="draft">Taslak</option>
              <option value="published">Yayında</option>
            </select>
          </Field>
        </div>
        <label className="flex min-h-11 items-center gap-3 text-sm font-semibold">
          <input
            type="checkbox"
            checked={draft.featured}
            onChange={(event) => setDraft({ ...draft, featured: event.target.checked })}
            className="size-4 accent-rust"
          />
          Yayını öne çıkar
        </label>
        <div className="sticky bottom-0 flex justify-end gap-2 border-t border-ink/10 bg-white py-4">
          <PanelButton onClick={onClose}>Vazgeç</PanelButton>
          <button
            type="submit"
            className="inline-flex min-h-10 items-center gap-2 bg-ink px-4 text-xs font-bold text-white hover:bg-rust"
          >
            <Save size={14} /> Kaydet
          </button>
        </div>
      </form>
    </EditorShell>
  );
}

function LanguageFields({ tr, en }: { tr: ReactNode; en: ReactNode }) {
  const [tab, setTab] = useState<"tr" | "en">("tr");
  return (
    <div>
      <div className="flex border-b border-ink/15" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "tr"}
          onClick={() => setTab("tr")}
          className={`min-h-11 px-5 text-xs font-bold ${tab === "tr" ? "bg-ink text-white" : ""}`}
        >
          Türkçe
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "en"}
          onClick={() => setTab("en")}
          className={`min-h-11 px-5 text-xs font-bold ${tab === "en" ? "bg-ink text-white" : ""}`}
        >
          English
        </button>
      </div>
      <div className="mt-5 space-y-5">{tab === "tr" ? tr : en}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-ink/55">
        {label}
      </span>
      {children}
    </label>
  );
}

function EditorShell({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-ink/45 p-0 backdrop-blur-sm sm:p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 280 }}
        className="ml-auto h-full w-full max-w-3xl overflow-y-auto bg-white p-5 shadow-2xl sm:p-8"
      >
        <div className="mb-8 flex items-center justify-between border-b border-ink/15 pb-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-rust">
              İçerik düzenleyici
            </p>
            <h2 className="mt-1 font-display text-4xl">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-11 place-items-center border border-ink/15"
            aria-label="Kapat"
          >
            <X size={19} />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

function SimpleSection({ section }: { section: Exclude<PanelSection, "overview" | "books" | "publications"> }) {
  const content: Record<typeof section, { title: string; description: string; rows: string[] }> = {
    pages: {
      title: "Sayfalar",
      description:
        "Plan 2 sayfalarının sırası ve görünürlüğü için hazırlanmış yönetim önizlemesi.",
      rows: [
        "Ana Sayfa",
        "Hakkında",
        "Araştırmalar",
        "Kitaplar",
        "Akademik Girişimler",
        "Dersler",
        "İletişim",
      ],
    },
    profile: {
      title: "Profil",
      description:
        "Profil, kurum ve akademik bağlantı alanlarının production panelindeki yerleşim önizlemesi.",
      rows: ["Ad ve akademik unvan", "Kısa biyografi (TR / EN)", "Kurum bilgisi", "Akademik profil bağlantıları"],
    },
    initiatives: {
      title: "Akademik Girişimler",
      description:
        "Girişim adı, açıklama, rol ve dış bağlantı alanları için hazırlanmış yönetim görünümü.",
      rows: ["Yerli Yeşil Yeni Platformu", "Afet Bilinci Derneği"],
    },
    courses: {
      title: "Dersler",
      description: "Ders adı, düzeyi, dönemi ve materyal bağlantıları için sade yönetim görünümü.",
      rows: ["Kalkınma Ekonomisi", "Teknoloji, Yenilik ve Sanayi Politikası"],
    },
    media: {
      title: "Medya",
      description: "Gerçek dosya servisi olmadan, mevcut yerel kitap kapaklarının seçimi.",
      rows: coverOptions,
    },
  };
  const current = content[section];
  return (
    <div>
      <PanelHeading eyebrow="İçerik alanı" title={current.title} description={current.description} />
      {section === "media" ? (
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {coverOptions.map((cover) => (
            <div key={cover} className="border border-ink/10 bg-white p-3">
              <div className="relative aspect-[2/3]">
                <Image src={cover} alt="Kitap kapağı" fill className="object-contain" sizes="180px" />
              </div>
              <p className="mt-3 truncate text-[10px] font-bold text-ink/45">{cover.split("/").pop()}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-7 divide-y divide-ink/10 border border-ink/10 bg-white">
          {current.rows.map((row, index) => (
            <div key={row} className="flex min-h-20 items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-4">
                <span className="font-display text-2xl text-rust">0{index + 1}</span>
                <span className="font-semibold">{row}</span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/35">
                Başlangıç verisi
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function PanelPreview() {
  const {
    books,
    publications,
    setBooks,
    setPublications,
    adminView,
    setAdminView,
    resetData,
  } = useDemoData();
  const [section, setSection] = useState<PanelSection>("overview");
  const [mobileNav, setMobileNav] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [editingPublication, setEditingPublication] = useState<Publication | null>(null);
  const [toast, setToast] = useState("");
  const initialBookOrder = useRef(books.length + 1);

  const sectionLabel = useMemo(
    () => navigation.find((item) => item.id === section)?.label ?? "Genel Bakış",
    [section],
  );

  useEffect(() => {
    const queryTask = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      if (params.get("new") === "book") {
        setSection("books");
        setEditingBook(emptyBook(initialBookOrder.current));
      }
      if (params.get("section") === "profile") setSection("profile");
    }, 0);
    return () => window.clearTimeout(queryTask);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function announce(message: string) {
    setToast(message);
  }

  function saveBook(book: Book) {
    const exists = books.some((item) => item.id === book.id);
    setBooks(exists ? books.map((item) => (item.id === book.id ? book : item)) : [...books, book]);
    setEditingBook(null);
    announce(exists ? "Kitap güncellendi." : "Yeni kitap eklendi.");
  }

  function savePublication(publication: Publication) {
    const exists = publications.some((item) => item.id === publication.id);
    setPublications(
      exists
        ? publications.map((item) => (item.id === publication.id ? publication : item))
        : [...publications, publication],
    );
    setEditingPublication(null);
    announce(exists ? "Yayın güncellendi." : "Yeni yayın eklendi.");
  }

  function reset() {
    if (!window.confirm("Tüm panel değişiklikleri silinip başlangıç verileri yüklensin mi?")) return;
    resetData();
    announce("Demo verileri başlangıç durumuna döndürüldü.");
  }

  function navigate(next: PanelSection) {
    setSection(next);
    setMobileNav(false);
  }

  return (
    <div className="min-h-screen bg-[#ece9e2] text-ink">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col bg-ink text-white lg:flex">
        <div className="flex h-[82px] items-center gap-3 border-b border-white/10 px-6">
          <span className="grid size-10 place-items-center border border-white/50 font-display text-lg">
            MT
          </span>
          <div>
            <p className="text-xs font-bold">İçerik Paneli</p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-white/40">
              Yerel demo
            </p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-4" aria-label="Panel menüsü">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => navigate(id)}
              className={`flex min-h-11 w-full items-center gap-3 px-3 text-left text-xs font-semibold transition-colors ${
                section === id ? "bg-white text-ink" : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
          <Link
            href="/tr"
            className="flex min-h-11 items-center gap-3 px-3 text-xs font-semibold text-white/60 hover:bg-white/10 hover:text-white"
          >
            <Eye size={16} />
            Siteyi Görüntüle
          </Link>
        </nav>
        <div className="border-t border-white/10 p-4">
          <label className="flex cursor-pointer items-center justify-between gap-3 px-2 py-3 text-xs text-white/70">
            Yönetici görünümü
            <input
              type="checkbox"
              checked={adminView}
              onChange={(event) => setAdminView(event.target.checked)}
              className="size-4 accent-rust"
            />
          </label>
          <button
            type="button"
            onClick={reset}
            className="mt-1 flex min-h-11 w-full items-center gap-3 px-2 text-xs text-white/45 hover:text-white"
          >
            <RefreshCcw size={15} />
            Demo verilerini sıfırla
          </button>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex h-[70px] items-center justify-between border-b border-ink/10 bg-[#ece9e2]/95 px-4 backdrop-blur lg:ml-[260px] lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileNav(true)}
            className="grid size-11 place-items-center border border-ink/10 bg-white lg:hidden"
            aria-label="Panel menüsünü aç"
          >
            <Menu size={19} />
          </button>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-ink/40">Panel</p>
            <p className="text-sm font-bold">{sectionLabel}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40 sm:block">
            Kaydedildi · Bu tarayıcı
          </span>
          <Link
            href="/tr"
            className="inline-flex min-h-10 items-center gap-2 border border-ink/15 bg-white px-3 text-xs font-bold"
          >
            <Eye size={14} />
            <span className="hidden sm:inline">Önizle</span>
          </Link>
        </div>
      </header>

      <main className="p-4 pb-20 lg:ml-[260px] lg:p-8 xl:p-10">
        <div className="mx-auto max-w-6xl">
          {section === "overview" && (
            <Overview books={books} publications={publications} onNavigate={navigate} />
          )}
          {section === "books" && (
            <BooksManager
              books={books}
              setBooks={setBooks}
              onEdit={setEditingBook}
              onAdd={() => setEditingBook(emptyBook(books.length + 1))}
              announce={announce}
            />
          )}
          {section === "publications" && (
            <PublicationsManager
              publications={publications}
              setPublications={setPublications}
              onEdit={setEditingPublication}
              onAdd={() => setEditingPublication(emptyPublication())}
              announce={announce}
            />
          )}
          {section !== "overview" && section !== "books" && section !== "publications" && (
            <SimpleSection section={section} />
          )}
        </div>
      </main>

      <AnimatePresence>
        {mobileNav && (
          <motion.div
            className="fixed inset-0 z-50 bg-ink/45 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              className="h-full w-[min(88vw,330px)] bg-ink p-4 text-white"
            >
              <div className="mb-4 flex h-14 items-center justify-between border-b border-white/10">
                <span className="font-display text-2xl">İçerik Paneli</span>
                <button
                  type="button"
                  onClick={() => setMobileNav(false)}
                  className="grid size-11 place-items-center"
                  aria-label="Menüyü kapat"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="space-y-1">
                {navigation.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => navigate(id)}
                    className={`flex min-h-12 w-full items-center gap-3 px-3 text-left text-sm ${
                      section === id ? "bg-white text-ink" : "text-white/70"
                    }`}
                  >
                    <Icon size={17} />
                    {label}
                  </button>
                ))}
              </nav>
              <div className="mt-5 border-t border-white/10 pt-4">
                <label className="flex min-h-12 items-center justify-between text-xs text-white/70">
                  Yönetici görünümü
                  <input
                    type="checkbox"
                    checked={adminView}
                    onChange={(event) => setAdminView(event.target.checked)}
                    className="size-4 accent-rust"
                  />
                </label>
                <button
                  type="button"
                  onClick={reset}
                  className="flex min-h-12 items-center gap-3 text-xs text-white/55"
                >
                  <RefreshCcw size={15} /> Demo verilerini sıfırla
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editingBook && (
          <BookEditor
            key={editingBook.id}
            initial={editingBook}
            onClose={() => setEditingBook(null)}
            onSave={saveBook}
          />
        )}
        {editingPublication && (
          <PublicationEditor
            key={editingPublication.id}
            initial={editingPublication}
            onClose={() => setEditingPublication(null)}
            onSave={savePublication}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-4 right-4 z-[60] flex max-w-sm items-center gap-3 bg-ink px-5 py-4 text-xs font-semibold text-white shadow-xl"
            role="status"
          >
            <Check size={16} className="text-emerald-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
