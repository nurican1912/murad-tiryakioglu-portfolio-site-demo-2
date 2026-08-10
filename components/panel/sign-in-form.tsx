"use client";

import { useActionState } from "react";
import { LogIn, ShieldAlert } from "lucide-react";
import { signInAction } from "@/lib/panel/actions";

export function SignInForm({ configured }: { configured: boolean }) {
  const [error, action, pending] = useActionState(signInAction, null);

  return (
    <main className="grid min-h-screen place-items-center bg-paper px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center gap-3">
          <span className="grid size-11 place-items-center border border-ink/60 font-display text-xl">
            MT
          </span>
          <div>
            <p className="font-display text-2xl leading-none">Site Yönetimi</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ink/65">
              Murad Tiryakioğlu
            </p>
          </div>
        </div>

        {!configured ? (
          <div className="flex gap-3 border border-ink/15 bg-white p-5 text-sm leading-6 text-ink/70">
            <ShieldAlert size={20} className="mt-0.5 shrink-0 text-rust" />
            <div>
              <p className="font-semibold text-ink">Panel henüz kurulmadı.</p>
              <p className="mt-2">
                Giriş yapabilmek için <code>PANEL_EMAIL</code>,{" "}
                <code>PANEL_PASSWORD_HASH</code> ve <code>PANEL_SESSION_SECRET</code>{" "}
                ortam değişkenleri tanımlanmalı. Kurulum adımları{" "}
                <code>KURULUM.md</code> dosyasında.
              </p>
            </div>
          </div>
        ) : (
          <form action={action} className="space-y-5 border border-ink/15 bg-white p-6">
            <label className="block">
              <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
                E-posta
              </span>
              <input
                name="email"
                type="email"
                required
                autoComplete="username"
                className="panel-input"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
                Şifre
              </span>
              <input
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="panel-input"
              />
            </label>

            {error && (
              <p role="alert" className="border border-rust/30 bg-rust/5 p-3 text-xs text-rust">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="flex min-h-12 w-full items-center justify-center gap-2 bg-ink text-xs font-bold uppercase tracking-[0.1em] text-white disabled:opacity-50"
            >
              <LogIn size={16} />
              {pending ? "Kontrol ediliyor…" : "Giriş yap"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
