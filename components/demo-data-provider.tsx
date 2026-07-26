"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { seedBooks } from "@/data/books";
import { seedPublications } from "@/data/publications";
import type { Book, Publication } from "@/data/types";

const STORAGE_KEY = "mt-academic-demo-plan-2";
const ADMIN_KEY = "mt-academic-admin-view-plan-2";

interface StoredData {
  books: Book[];
  publications: Publication[];
}

interface DemoDataContextValue extends StoredData {
  adminView: boolean;
  hydrated: boolean;
  setBooks: (books: Book[]) => void;
  setPublications: (publications: Publication[]) => void;
  setAdminView: (enabled: boolean) => void;
  resetData: () => void;
}

const DemoDataContext = createContext<DemoDataContextValue | null>(null);

export function DemoDataProvider({ children }: { children: ReactNode }) {
  const [books, updateBooks] = useState<Book[]>(seedBooks);
  const [publications, updatePublications] = useState<Publication[]>(seedPublications);
  const [adminView, updateAdminView] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const hydrationTask = window.setTimeout(() => {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as Partial<StoredData>;
          if (Array.isArray(parsed.books)) updateBooks(parsed.books);
          if (Array.isArray(parsed.publications)) {
            const storedPublications = parsed.publications;
            const storedIds = new Set(storedPublications.map((publication) => publication.id));
            updatePublications([
              ...storedPublications,
              ...seedPublications.filter((publication) => !storedIds.has(publication.id)),
            ]);
          }
        }
        updateAdminView(window.localStorage.getItem(ADMIN_KEY) === "true");
      } catch {
        // Invalid demo storage falls back to typed seed data.
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(hydrationTask);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ books, publications }));
  }, [books, publications, hydrated]);

  const setBooks = useCallback((next: Book[]) => updateBooks(next), []);
  const setPublications = useCallback(
    (next: Publication[]) => updatePublications(next),
    [],
  );
  const setAdminView = useCallback((enabled: boolean) => {
    updateAdminView(enabled);
    window.localStorage.setItem(ADMIN_KEY, String(enabled));
  }, []);

  const resetData = useCallback(() => {
    updateBooks(seedBooks);
    updatePublications(seedPublications);
    window.localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({
      books,
      publications,
      adminView,
      hydrated,
      setBooks,
      setPublications,
      setAdminView,
      resetData,
    }),
    [
      books,
      publications,
      adminView,
      hydrated,
      setBooks,
      setPublications,
      setAdminView,
      resetData,
    ],
  );

  return <DemoDataContext.Provider value={value}>{children}</DemoDataContext.Provider>;
}

export function useDemoData() {
  const context = useContext(DemoDataContext);
  if (!context) {
    throw new Error("useDemoData must be used within DemoDataProvider");
  }
  return context;
}
